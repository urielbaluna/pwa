import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QRCodeComponent } from 'angularx-qrcode';
import { BrowserQRCodeReader } from '@zxing/browser';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [QRCodeComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

  qrValue = '';
  scannedCodes: string[] = JSON.parse(localStorage.getItem('codes') || '[]');
  scannerActive = false;

  generateQR() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    this.qrValue = Array.from({ length: 6 })
      .map(() => chars.charAt(Math.floor(Math.random() * chars.length)))
      .join('');
  }

  async scanQR() {
    this.scannerActive = true;

    const reader = new BrowserQRCodeReader();
    const devices = await BrowserQRCodeReader.listVideoInputDevices();
    const deviceId = devices[0].deviceId;

    const result = await reader.decodeOnceFromVideoDevice(deviceId, 'video');
    this.saveCode(result.getText());

    this.scannerActive = false;
  }

  saveCode(code: string) {
    if (!this.scannedCodes.includes(code)) {
      this.scannedCodes.push(code);
      localStorage.setItem('codes', JSON.stringify(this.scannedCodes));
    }
  }
}
