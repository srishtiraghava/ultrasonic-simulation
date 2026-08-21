# EchoGuard — Ultrasonic Acoustic Spatial Air-Gap Radar Simulator

EchoGuard is a polished browser simulation of a proposed acoustic spatial-anomaly pipeline for AI proctoring. It produces synthetic 19–22 kHz carrier/reflection signals and connects them to FFT, STFT, Doppler, dual-microphone AoA, differential filtering, persistence, keyboard gating, sensor fusion, threat classification, and event metadata.

## Features

- Interactive room radar: drag the active object or use distance/angle controls.
- Physics-inspired two-way Doppler model, reflection-delay model, phase/AoA model, and computed fusion score.
- Animated waveform, spectrum, spectrogram, pulse sweep, status cards, event log, and six reproducible demos.
- Browser `keydown` listener suppresses a nearby synthetic acoustic anomaly.
- Responsive navy-and-white scientific security dashboard.

## Run

```bash
npm install
npm run dev
npm run build
```

## Architecture

`src/logic/` contains independent signal, Doppler, reflection, microphone, AoA, filtering, persistence and fusion calculations. `src/components/` renders panels from a shared simulation state. `src/data/scenarios.js` holds deterministic scenario presets.

## Demo scenarios

Normal Exam, Typing, Phone on Side, Second Person, Stationary Tablet, and Noisy Environment update object identity, position, motion, noise, and persistence together. This changes every analysis panel without hardcoded risk values.

## Privacy and limitations

All displayed data is synthetic. EchoGuard stores no raw audio or video and does no speech transcription. This simulation does not prove that a laptop can operate as ultrasonic radar: physical performance depends on speaker/microphone bandwidth, sample rate, permission, acoustics, SNR, geometry, mic spacing, and calibration. Future prototypes could use a calibrated external microphone array, ultrasonic transducer, ADC, ESP32, or Raspberry Pi.

## Project structure

```
src/
  components/  dashboard panels and charts
  data/        reproducible scenarios
  logic/       DSP-inspired simulation modules
  App.jsx      state orchestration
  main.jsx     application entry point
```
