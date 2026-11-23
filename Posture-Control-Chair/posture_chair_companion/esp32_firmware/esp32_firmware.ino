#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>

BLEServer* pServer = NULL;
BLECharacteristic* pCharacteristic = NULL;
bool deviceConnected = false;
bool oldDeviceConnected = false;

// UUIDs matching the Flutter App (from ble_constants.dart)
#define SERVICE_UUID        "4fafc201-1fb5-459e-8fcc-c5c9c331914b"
#define CHARACTERISTIC_UUID "beb5483e-36e1-4688-b7f5-ea07361b26a8"

// Define the Analog Input Pins for the FSR Pressure Sensors
// You can adjust these pins based on your actual ESP32 wiring
const int PIN_LEFT = 32;
const int PIN_RIGHT = 33;
const int PIN_BACK = 34;
const int PIN_NECK = 35;
//additionalyy if you want yaha p add krna ek aur and you are good to go

class MyServerCallbacks: public BLEServerCallbacks {
    void onConnect(BLEServer* pServer) {
      deviceConnected = true;
    };

    void onDisconnect(BLEServer* pServer) {
      deviceConnected = false;
    }
};

void setup() {
  Serial.begin(115200);

  // Initialize sensor pins
  pinMode(PIN_LEFT, INPUT);
  pinMode(PIN_RIGHT, INPUT);
  pinMode(PIN_BACK, INPUT);
  pinMode(PIN_NECK, INPUT);

  // Create the BLE Device
  // Name matches the prefix expected by the app (PostureChair)
  BLEDevice::init("PostureChair");

  // Create the BLE Server
  pServer = BLEDevice::createServer();
  pServer->setCallbacks(new MyServerCallbacks());

  // Create the BLE Service
  BLEService *pService = pServer->createService(SERVICE_UUID);

  // Create a BLE Characteristic for Notifications
  pCharacteristic = pService->createCharacteristic(
                      CHARACTERISTIC_UUID,
                      BLECharacteristic::PROPERTY_READ   |
                      BLECharacteristic::PROPERTY_NOTIFY
                    );

  // Create a BLE Descriptor for Notifications
  pCharacteristic->addDescriptor(new BLE2902());

  // Start the service
  pService->start();

  // Start advertising
  BLEAdvertising *pAdvertising = BLEDevice::getAdvertising();
  pAdvertising->addServiceUUID(SERVICE_UUID);
  pAdvertising->setScanResponse(false);
  pAdvertising->setMinPreferred(0x0);  // set value to 0x00 to not advertise this parameter
  BLEDevice::startAdvertising();
  Serial.println("BLE Started. Waiting for a client connection...");
}

void loop() {
    // Notify changed value if device is connected
    if (deviceConnected) {
        // Read the analog values from the sensors
        int leftVal = analogRead(PIN_LEFT);
        int rightVal = analogRead(PIN_RIGHT);
        int backVal = analogRead(PIN_BACK);
        int neckVal = analogRead(PIN_NECK);

        // Construct JSON payload format: {"l": 312, "r": 298, "b": 521, "n": 180}
        char payload[100];
        snprintf(payload, sizeof(payload), "{\"l\":%d,\"r\":%d,\"b\":%d,\"n\":%d}", 
                 leftVal, rightVal, backVal, neckVal);

        // Update characteristic value and notify app
        pCharacteristic->setValue(payload);
        pCharacteristic->notify();
        Serial.println(payload);
        
        delay(100); // 100ms delay for updates (10Hz). Adjust as needed to avoid overwhelming Bluetooth.
    }
    
    // Disconnecting
    if (!deviceConnected && oldDeviceConnected) {
        delay(500); // give the bluetooth stack the chance to get things ready
        pServer->startAdvertising(); // restart advertising
        Serial.println("Client disconnected. Restarted advertising.");
        oldDeviceConnected = deviceConnected;
    }
    
    // Connecting
    if (deviceConnected && !oldDeviceConnected) {
        Serial.println("Client connected!");
        oldDeviceConnected = deviceConnected;
    }
}
