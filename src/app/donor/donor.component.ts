import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-donor',
  imports:[FormsModule],
  templateUrl: './donor.component.html',
})
export class DonorComponent {
  selectedFile: File | null = null;
  baseUrl = 'https://blood-bridge-server.onrender.com'; // replace with actual backend URL

  constructor(private http: HttpClient) {}

  // File selection
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // Upload API Call
  onUpload() {
    if (!this.selectedFile) return;

    const formData = new FormData();
    formData.append('file', this.selectedFile);

    const headers = new HttpHeaders({
      Authorization: 'Bearer ' + localStorage.getItem('token') || '',
    });

    this.http.patch(`${this.baseUrl}/api/v1/upload-medical-path`, formData, { headers }).subscribe({
      next: (res) => alert('Upload successful'),
      error: (err) => alert('Upload failed: ' + err.error.message),
    });
  }

  // Download API Call
  onDownload() {
    const headers = new HttpHeaders({
      Authorization: 'Bearer ' + localStorage.getItem('token') || '',
    });

    this.http
      .get(`${this.baseUrl}/download-medical-path`, {
        headers,
        responseType: 'blob',
      })
      .subscribe((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'medical_certificate.pdf'; // or any default name
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
      });
  }
}
