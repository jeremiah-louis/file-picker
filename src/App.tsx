import React from 'react';
import './App.css';
import { GoogleDrivePicker } from './components/google-drive-picker';
import { OneDrivePicker } from './components/one-drive-picker';

function App() {
  return (
    <>
    <OneDrivePicker />
    <GoogleDrivePicker />
    </>
  );  
}

export default App;