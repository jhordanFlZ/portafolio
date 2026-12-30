import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should validate empty contact form fields', () => {
    component.contactName = '';
    component.contactEmail = '';
    component.contactMessage = '';
    component.submitContactForm();
    expect(component.formError()).toContain('completa todos los campos');
  });

  it('should validate invalid email format', () => {
    component.contactName = 'Ana';
    component.contactEmail = 'correo-invalido';
    component.contactMessage = 'Hola';
    component.submitContactForm();
    expect(component.formError()).toContain('correo electrónico válido');
  });
});
