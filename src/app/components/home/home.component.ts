import { Component, OnDestroy, ViewChild, ElementRef, afterNextRender, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ThreeService } from '../../services/three.service';
import { ProjectsComponent } from '../projects/projects.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, ProjectsComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnDestroy {
  @ViewChild('canvas') private canvasRef!: ElementRef<HTMLCanvasElement>;

  readonly emailCopied = signal(false);
  readonly formSent = signal(false);
  readonly formError = signal('');

  contactName = '';
  contactEmail = '';
  contactMessage = '';

  constructor(private threeService: ThreeService) {
    afterNextRender(() => {
      if (this.canvasRef?.nativeElement) {
        this.threeService.init(this.canvasRef.nativeElement);
      }
    });
  }

  ngOnDestroy(): void {
    this.threeService.cleanup();
  }

  copyEmail(): void {
    const email = 'jhordanflorez0@gmail.com';
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(email).then(() => {
        this.emailCopied.set(true);
        setTimeout(() => this.emailCopied.set(false), 2500);
      });
    }
  }

  submitContactForm(): void {
    const name = this.contactName.trim();
    const email = this.contactEmail.trim();
    const message = this.contactMessage.trim();

    if (!name || !email || !message) {
      this.formError.set('Por favor completa todos los campos antes de enviar.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.formError.set('Por favor ingresa un correo electrónico válido.');
      return;
    }

    this.formError.set('');
    this.formSent.set(true);

    if (typeof window !== 'undefined') {
      const subject = encodeURIComponent(`Contacto desde portafolio — ${name}`);
      const body = encodeURIComponent(`Nombre: ${name}\nCorreo: ${email}\n\nMensaje:\n${message}`);
      window.location.href = `mailto:jhordanflorez0@gmail.com?subject=${subject}&body=${body}`;
    }

    this.contactName = '';
    this.contactEmail = '';
    this.contactMessage = '';
    setTimeout(() => this.formSent.set(false), 5000);
  }
}
