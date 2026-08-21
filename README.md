# EchoGuard

## Ultrasonic Acoustic Spatial Air-Gap Radar Simulator

EchoGuard is an interactive, browser-only simulation of an ultrasonic sensing and risk-scoring architecture for proctored examinations. It synthesizes reflections, Doppler shifts, FFT/STFT views, dual-microphone phase/AoA estimates, keyboard correlation, persistence, and sensor fusion. It never records, uploads, or stores ambient audio.

## Run locally

```bash
npm install
npm run dev
```

## Architecture

The simulation engine (`src/logic`) derives Doppler shift from object velocity using a simplified two-way acoustic relationship, maps object angle to a synthetic microphone phase offset and AoA, and fuses frequency, motion, spatial, persistence, noise, and keyboard-gate values into a clearly labelled *simulation score*. UI components are rendered from this shared state so moving an object, using sliders, or selecting a demo updates every panel.

## Demo scenarios

Normal exam and typing exercise the candidate/keyboard paths. Phone, tablet, and second-person scenarios create persistent side/rear spatial signatures. Noisy environment raises the noise floor without a persistent high-confidence spatial result. Pressing an actual keyboard key activates the browser keydown correlation gate.

## Privacy

All displayed signals, rooms, objects, and events are synthetic. The app processes no microphone stream, stores no raw ambient audio/video, and performs no transcription.

## Simulation vs physical prototype

This repository demonstrates a proposed signal-processing architecture, not a proven physical sensing product. Browser and hardware performance depends on speaker/microphone response, sampling rate, audio permissions, ultrasonic bandwidth, room geometry, spacing, calibration, and signal-to-noise ratio. Many laptops cannot reliably transmit or capture 19–22 kHz. A future hardware prototype could use an external microphone array, ultrasonic transducer, ADC, ESP32/Raspberry Pi, and calibrated DSP pipeline.

## Project structure

```
src/
  data/scenarios.js       reproducible scenario presets
  logic/simulator.js      Doppler, AoA, sensor-fusion model
  logic/signalGenerator.js synthetic waveform and spectrum generators
  App.jsx                 interactive dashboard
  index.css               responsive security-operations visual design
```
