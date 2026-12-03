/* eslint-disable no-console */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

function createZip() {
  try {
    // Use PowerShell to create zip
    const command = `powershell -Command "& { Add-Type -AssemblyName System.IO.Compression.FileSystem; [IO.Compression.ZipFile]::CreateFromDirectory('D:\\BizerraTudo', 'D:\\BizerraTudo\\BizerraTudo-CODIGO-FONTE.zip') }`;
    execSync(command, { stdio: 'inherit' });
    console.log('Zip created successfully');
  } catch (error) {
    console.error('Error creating zip:', error.message);
  }
}

createZip();