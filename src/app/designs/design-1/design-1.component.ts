import { Component, inject, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-design-1',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-brand-white">
      <!-- Top Bar -->
      <div class="bg-brand-navy text-brand-white py-2 px-4 text-sm">
        <div class="max-w-7xl mx-auto flex justify-between items-center">
          <span class="font-medium">ASV Telefónica - 28+ años de experiencia</span>
          <a href="tel:012647232" class="flex items-center gap-2 hover:text-brand-light-blue transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
            </svg>
            <span>{{ content().contact.phone2 }}</span>
          </a>
        </div>
      </div>

      <!-- Header -->
      <header [class]="scrolled() ? 'sticky top-0 z-50 bg-brand-white shadow-lg' : 'sticky top-0 z-50 bg-brand-white/95'">
        <div class="max-w-7xl mx-auto px-4">
          <div class="flex justify-between items-center py-4">
            <a routerLink="/" class="flex items-center gap-3">
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-12 object-contain">
            </a>

            <nav class="hidden lg:flex items-center gap-8">
              @for (item of navItems(); track item.label) {
                <a [routerLink]="item.href" 
                   class="font-semibold text-sm tracking-wider text-brand-navy hover:text-brand-light-blue transition-colors uppercase">
                  {{ item.label }}
                </a>
              }
            </nav>

            <a href="tel:012442656" class="hidden lg:flex items-center gap-2 text-brand-navy">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              <div class="text-right">
                <div class="text-xs text-brand-medium-gray">LLÁMANOS</div>
                <div class="font-semibold">{{ content().contact.phone1 }}</div>
              </div>
            </a>

            <button (click)="mobileMenuOpen.set(!mobileMenuOpen())" class="lg:hidden">
              @if (mobileMenuOpen()) {
                <svg class="w-6 h-6 text-brand-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              } @else {
                <svg class="w-6 h-6 text-brand-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              }
            </button>
          </div>
        </div>

        @if (mobileMenuOpen()) {
          <div class="lg:hidden bg-brand-white border-t border-brand-light-gray/30">
            <nav class="max-w-7xl mx-auto px-4 py-4">
              @for (item of navItems(); track item.label) {
                <a [routerLink]="item.href" 
                   (click)="mobileMenuOpen.set(false)"
                   class="block py-3 text-brand-navy font-semibold border-b border-brand-light-gray/20">
                  {{ item.label }}
                </a>
              }
            </nav>
          </div>
        }
      </header>

      <!-- Hero Section -->
      <section class="relative min-h-[600px] flex items-center bg-brand-navy">
        <div class="absolute inset-0 bg-cover bg-center opacity-10"
             style="background-image: url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920')"></div>
        <div class="relative max-w-7xl mx-auto px-4 py-24">
          <div class="max-w-3xl">
            <div class="mb-6">
              <span class="inline-block px-4 py-1 bg-brand-light-blue/20 text-brand-light-blue text-sm font-medium rounded-full mb-4">
                Soluciones Empresariales
              </span>
            </div>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-white mb-6 leading-tight">
              SISTEMAS ELÉCTRICOS,<br>
              ESTABILIZADORES, UPS<br>
              Y GABINETE
            </h1>
            <p class="text-lg text-brand-light-gray mb-8 max-w-xl">
              Más de 28 años brindando asesoría, servicios y venta de equipos de telecomunicaciones en Perú.
            </p>
            <a href="#soluciones" 
               class="inline-flex items-center gap-2 bg-brand-light-blue hover:bg-brand-light-blue/90 text-brand-navy font-semibold px-8 py-4 transition-all">
              VER SOLUCIONES
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      <!-- About Section -->
      <section class="py-24 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div class="flex items-center gap-6 mb-8">
                <div class="text-center">
                  <span class="text-7xl font-bold text-brand-navy">{{ content().company.yearsExperience }}</span>
                  <p class="text-sm text-brand-medium-gray mt-1">AÑOS DE</p>
                  <p class="text-sm text-brand-medium-gray">EXPERIENCIA</p>
                </div>
                <div class="h-28 w-px bg-brand-light-gray"></div>
                <div>
                  <p class="text-xl font-semibold text-brand-navy leading-tight">
                    TELECOMUNICACIONES<br>& REDES
                  </p>
                </div>
              </div>
              <p class="text-brand-medium-gray mb-6 leading-relaxed text-lg">
                <strong class="text-brand-navy">{{ content().company.name }}</strong> {{ content().company.description }}
              </p>
              <p class="text-brand-medium-gray mb-8 leading-relaxed">
                Nuestro departamento de servicio técnico cuenta con personal altamente calificado, con más de 28 años de Experiencia.
              </p>
              <a routerLink="/nosotros" 
                 class="inline-flex items-center gap-2 text-brand-navy font-semibold hover:text-brand-light-blue transition-colors group">
                CONOCE MÁS DE NOSOTROS
                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
            <div class="relative">
              <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800" 
                   alt="Telecomunicaciones" 
                   class="rounded-lg shadow-2xl">
              <div class="absolute -bottom-6 -left-6 bg-brand-navy text-brand-white p-6 rounded-lg">
                <p class="text-sm font-medium">Certificados en</p>
                <p class="text-lg font-bold">Redes & Fibra Óptica</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Solutions Section -->
      <section id="soluciones" class="py-24 bg-brand-light-gray/20">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="text-sm text-brand-medium-gray font-medium tracking-wider uppercase">Nuestras Soluciones</span>
            <h2 class="text-4xl font-bold text-brand-navy mt-4">SERVICIOS ESPECIALIZADOS</h2>
            <div class="w-20 h-1 bg-brand-light-blue mx-auto mt-6"></div>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            @for (service of content().services; track service.title) {
              <div class="bg-brand-white rounded-lg shadow-lg overflow-hidden group hover:shadow-xl transition-shadow">
                <div class="h-52 overflow-hidden">
                  <img [src]="service.image" 
                       [alt]="service.title"
                       class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                </div>
                <div class="p-8">
                  <h3 class="text-xl font-bold text-brand-navy mb-3">{{ service.title }}</h3>
                  <p class="text-brand-medium-gray mb-6 leading-relaxed text-sm">{{ service.description }}</p>
                  <a [routerLink]="service.link" 
                     class="inline-flex items-center gap-2 text-brand-navy font-semibold hover:text-brand-light-blue transition-colors text-sm group">
                    LEER MÁS
                    <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                  </a>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Brands Section -->
      <section class="py-24 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="text-sm text-brand-medium-gray font-medium tracking-wider uppercase">Alianzas Estratégicas</span>
            <h2 class="text-4xl font-bold text-brand-navy mt-4">PRESTIGIOSAS MARCAS</h2>
            <p class="text-brand-medium-gray mt-6 max-w-2xl mx-auto">
              Nuestra Garantía viene respaldada por prestigiosas marcas del <strong class="text-brand-navy">MERCADO MUNDIAL</strong>
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            @for (brand of content().brands; track brand.name) {
              <div class="bg-brand-light-gray/10 border border-brand-light-gray/30 rounded-lg p-6 flex flex-col items-center justify-center hover:border-brand-light-blue hover:shadow-lg transition-all">
                @if (brand.logoUrl) {
                  <img [src]="brand.logoUrl" 
                       [alt]="brand.name"
                       class="h-10 object-contain mb-3 grayscale hover:grayscale-0 transition-all">
                } @else {
                  <div class="h-10 flex items-center justify-center mb-3">
                    <span class="text-2xl font-bold text-brand-medium-gray">{{ brand.name.charAt(0) }}</span>
                  </div>
                }
                <span class="text-xs font-semibold text-brand-medium-gray text-center">{{ brand.name }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Contact Section -->
      <section class="py-24 bg-brand-light-gray/20">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="text-sm text-brand-medium-gray font-medium tracking-wider uppercase">Contáctenos</span>
            <h2 class="text-4xl font-bold text-brand-navy mt-4">ESTAMOS PARA AYUDARTE</h2>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <!-- Address -->
            <div class="bg-brand-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div class="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-7 h-7 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
              </div>
              <h3 class="font-bold text-brand-navy mb-3 uppercase text-sm">Oficina</h3>
              <p class="text-brand-medium-gray text-sm leading-relaxed">{{ content().contact.address }}</p>
            </div>

            <!-- Email -->
            <div class="bg-brand-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div class="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-7 h-7 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 class="font-bold text-brand-navy mb-3 uppercase text-sm">Correo Electrónico</h3>
              <a [href]="'mailto:' + content().contact.email" 
                 class="text-brand-medium-gray text-sm hover:text-brand-light-blue transition-colors">
                {{ content().contact.email }}
              </a>
            </div>

            <!-- Phone -->
            <div class="bg-brand-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div class="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-7 h-7 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <h3 class="font-bold text-brand-navy mb-3 uppercase text-sm">Central Telefónica</h3>
              <p class="text-brand-medium-gray text-sm">{{ content().contact.phone1 }}</p>
            </div>

            <!-- WhatsApp -->
            <div class="bg-brand-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow">
              <div class="w-16 h-16 bg-brand-navy rounded-full flex items-center justify-center mx-auto mb-6">
                <svg class="w-7 h-7 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>
                </svg>
              </div>
              <h3 class="font-bold text-brand-navy mb-3 uppercase text-sm">WhatsApp/Celular</h3>
              <p class="text-brand-medium-gray text-sm">{{ content().contact.whatsapp }}</p>
            </div>
          </div>

          <!-- Social Links -->
          <div class="text-center mt-16">
            <h4 class="font-bold text-brand-navy mb-6 uppercase text-sm">Síguenos</h4>
            <div class="flex justify-center gap-4">
              <a href="#" class="w-12 h-12 bg-brand-navy rounded-full flex items-center justify-center text-brand-white hover:bg-brand-light-blue transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" class="w-12 h-12 bg-brand-navy rounded-full flex items-center justify-center text-brand-white hover:bg-brand-light-blue transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" class="w-12 h-12 bg-brand-navy rounded-full flex items-center justify-center text-brand-white hover:bg-brand-light-blue transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="#" class="w-12 h-12 bg-brand-navy rounded-full flex items-center justify-center text-brand-white hover:bg-brand-light-blue transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="bg-brand-navy text-brand-white">
        <div class="max-w-7xl mx-auto px-4 py-16">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            <div>
              <h3 class="text-lg font-bold mb-6 pb-2 border-b border-brand-white/20">CONTÁCTENOS</h3>
              <div class="space-y-4">
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 mt-1 flex-shrink-0 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  <div>
                    <h4 class="font-semibold mb-1 text-sm">OFICINA</h4>
                    <p class="text-sm text-brand-light-gray">{{ content().contact.address }}</p>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 mt-1 flex-shrink-0 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  <div>
                    <h4 class="font-semibold mb-1 text-sm">CORREO</h4>
                    <a [href]="'mailto:' + content().contact.email" class="text-sm text-brand-light-gray hover:text-brand-light-blue transition-colors">
                      {{ content().contact.email }}
                    </a>
                  </div>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 mt-1 flex-shrink-0 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  <div>
                    <h4 class="font-semibold mb-1 text-sm">TELÉFONO</h4>
                    <p class="text-sm text-brand-light-gray">{{ content().contact.phone1 }}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 class="text-lg font-bold mb-6 pb-2 border-b border-brand-white/20">NAVEGACIÓN</h3>
              <nav class="space-y-3">
                <a routerLink="/" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Inicio</a>
                <a routerLink="/nosotros" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Nosotros</a>
                <a href="#soluciones" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Soluciones</a>
                <a routerLink="/contactenos" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Contáctenos</a>
              </nav>
            </div>

            <div>
              <h3 class="text-lg font-bold mb-6 pb-2 border-b border-brand-white/20">SÍGUENOS</h3>
              <div class="flex gap-3">
                <a href="#" class="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>

            <div>
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-14 mb-4 brightness-0 invert">
              <p class="text-sm text-brand-light-gray">
                Asesoría, Servicio y Venta de Equipos y Accesorios para Telecomunicaciones y Redes.
              </p>
            </div>
          </div>
        </div>

        <div class="border-t border-brand-white/10">
          <div class="max-w-7xl mx-auto px-4 py-4 text-center text-sm text-brand-light-gray">
            <p>©2021 ASV TELEFONICA - Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <!-- WhatsApp Button -->
      <a href="https://wa.me/51983453408" 
         target="_blank"
         class="fixed bottom-6 right-6 bg-green-500 text-brand-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors z-50">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      <!-- Design Switcher -->
      <div class="fixed bottom-6 left-6 z-50">
        <div class="bg-brand-navy text-brand-white rounded-lg shadow-lg overflow-hidden">
          <div class="px-4 py-2 border-b border-brand-white/20 text-xs font-semibold uppercase tracking-wider">
            Diseños
          </div>
          <div class="flex flex-col">
            @for (i of [1,2,3,4,5]; track i) {
              <button (click)="switchDesign(i)" 
                      [class]="'px-4 py-2 text-sm hover:bg-brand-light-blue transition-colors ' + (currentDesign() === i ? 'bg-brand-light-blue text-brand-navy font-semibold' : '')">
                /{{ i }}
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class Design1Component {
  private contentService = inject(ContentService);
  private router = inject(Router);

  content = this.contentService.siteContent;
  navItems = signal(this.contentService.getNavItems());
  localLogo = signal(this.contentService.getLocalLogoUrl());
  
  scrolled = signal(false);
  mobileMenuOpen = signal(false);
  currentDesign = signal(1);

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.scrolled.set(window.scrollY > 50);
      });
    }
  }

  switchDesign(design: number) {
    this.router.navigate(['/' + design]);
  }
}
