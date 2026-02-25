import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-design-2',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-brand-white">
      <!-- Header with glass effect -->
      <header class="fixed top-0 left-0 right-0 z-50">
        <div class="backdrop-blur-xl bg-brand-navy/80 border-b border-brand-light-blue/20">
          <div class="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
            <div class="flex items-center gap-4">
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-10 brightness-0 invert">
              <span class="hidden sm:block text-brand-light-blue text-sm font-medium">28+ años de experiencia</span>
            </div>
            <nav class="hidden lg:flex items-center gap-6">
              @for (item of navItems(); track item.label) {
                <a [routerLink]="item.href" 
                   class="text-brand-white/80 hover:text-brand-light-blue transition-colors text-sm font-medium">
                  {{ item.label }}
                </a>
              }
            </nav>
            <a [href]="'tel:' + content().contact.phone1" 
               class="hidden md:flex items-center gap-2 bg-gradient-to-r from-brand-light-blue to-brand-light-blue/70 text-brand-navy px-4 py-2 rounded-full font-semibold text-sm">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              {{ content().contact.phone1 }}
            </a>
            <button (click)="mobileMenuOpen.set(!mobileMenuOpen())" class="lg:hidden text-brand-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      @if (mobileMenuOpen()) {
        <div class="fixed inset-0 z-40 lg:hidden" (click)="mobileMenuOpen.set(false)">
          <div class="absolute inset-0 bg-brand-navy/90 backdrop-blur-xl"></div>
          <nav class="relative h-full flex flex-col items-center justify-center gap-6">
            @for (item of navItems(); track item.label) {
              <a [routerLink]="item.href" 
                 (click)="mobileMenuOpen.set(false)"
                 class="text-2xl text-brand-white font-semibold hover:text-brand-light-blue transition-colors">
                {{ item.label }}
              </a>
            }
          </nav>
        </div>
      }

      <!-- Hero with gradient and glassmorphism -->
      <section class="relative min-h-screen flex items-center overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-brand-navy via-brand-navy/95 to-brand-light-blue/80"></div>
        <div class="absolute inset-0 opacity-30">
          <div class="absolute top-20 left-20 w-72 h-72 bg-brand-light-blue/30 rounded-full blur-3xl animate-pulse"></div>
          <div class="absolute bottom-20 right-20 w-96 h-96 bg-brand-light-blue/20 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
        </div>
        <div class="absolute inset-0 bg-cover bg-center opacity-10"
             style="background-image: url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920')"></div>
        
        <div class="relative max-w-7xl mx-auto px-4 py-32 pt-40">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div class="inline-flex items-center gap-2 bg-brand-white/10 backdrop-blur-sm border border-brand-light-blue/30 rounded-full px-4 py-2 mb-8">
                <span class="w-2 h-2 bg-brand-light-blue rounded-full animate-pulse"></span>
                <span class="text-brand-light-blue text-sm font-medium">Innovación en Telecomunicaciones</span>
              </div>
              <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-white mb-6 leading-tight">
                SISTEMAS<br>
                <span class="bg-gradient-to-r from-brand-light-blue to-brand-white bg-clip-text text-transparent">ELÉCTRICOS</span>
                <br>Y REDES
              </h1>
              <p class="text-lg text-brand-light-gray mb-8 max-w-lg">
                Transformamos la infraestructura de comunicaciones de tu empresa con tecnología de vanguardia y más de 28 años de experiencia.
              </p>
              <div class="flex flex-wrap gap-4">
                <a href="#soluciones" 
                   class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-light-blue to-brand-light-blue/80 hover:from-brand-light-blue/90 hover:to-brand-light-blue/70 text-brand-navy font-semibold px-8 py-4 rounded-full transition-all transform hover:scale-105">
                  EXPLORAR SOLUCIONES
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </a>
                <a routerLink="/contactenos" 
                   class="inline-flex items-center gap-2 bg-brand-white/10 backdrop-blur-sm border border-brand-light-blue/30 hover:bg-brand-white/20 text-brand-white font-semibold px-8 py-4 rounded-full transition-all">
                  CONTACTAR
                </a>
              </div>
            </div>
            <div class="hidden lg:block relative">
              <div class="backdrop-blur-xl bg-brand-white/10 border border-brand-light-blue/20 rounded-3xl p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div class="text-center">
                  <div class="text-8xl font-bold bg-gradient-to-r from-brand-light-blue to-brand-white bg-clip-text text-transparent">
                    28+
                  </div>
                  <div class="text-xl text-brand-white mt-2">Años de Experiencia</div>
                  <div class="w-16 h-1 bg-brand-light-blue mx-auto mt-4 rounded-full"></div>
                  <p class="text-brand-light-gray mt-4 text-sm">Líderes en telecomunicaciones empresariales en Perú</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Scroll indicator -->
        <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg class="w-6 h-6 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </div>
      </section>

      <!-- About with glass cards -->
      <section class="py-24 bg-brand-white relative overflow-hidden">
        <div class="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-navy to-transparent"></div>
        <div class="max-w-7xl mx-auto px-4">
          <div class="grid lg:grid-cols-2 gap-16 items-center">
            <div class="relative">
              <div class="absolute -inset-4 bg-gradient-to-r from-brand-light-blue/20 to-brand-navy/20 rounded-3xl blur-2xl"></div>
              <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800" 
                   alt="Telecomunicaciones" 
                   class="relative rounded-2xl shadow-2xl">
              <div class="absolute -bottom-8 -right-8 backdrop-blur-xl bg-brand-navy/90 border border-brand-light-blue/30 rounded-2xl p-6">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-brand-light-blue rounded-full flex items-center justify-center">
                    <svg class="w-6 h-6 text-brand-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                  </div>
                  <div>
                    <div class="text-brand-white font-bold">Certificados</div>
                    <div class="text-brand-light-gray text-sm">Redes & Fibra Óptica</div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <span class="inline-block px-4 py-1 bg-brand-light-blue/10 text-brand-light-blue text-sm font-medium rounded-full mb-4">
                Sobre Nosotros
              </span>
              <h2 class="text-4xl font-bold text-brand-navy mb-6">
                {{ content().company.yearsExperience }} Años de<br>
                <span class="bg-gradient-to-r from-brand-navy to-brand-light-blue bg-clip-text text-transparent">Excelencia</span>
              </h2>
              <p class="text-brand-medium-gray mb-6 leading-relaxed">
                <strong class="text-brand-navy">{{ content().company.name }}</strong> {{ content().company.description }}
              </p>
              <div class="grid grid-cols-2 gap-4 mb-8">
                <div class="backdrop-blur-sm bg-brand-light-gray/10 border border-brand-light-gray/30 rounded-xl p-4">
                  <div class="text-3xl font-bold text-brand-navy">100+</div>
                  <div class="text-brand-medium-gray text-sm">Clientes Satisfechos</div>
                </div>
                <div class="backdrop-blur-sm bg-brand-light-gray/10 border border-brand-light-gray/30 rounded-xl p-4">
                  <div class="text-3xl font-bold text-brand-navy">500+</div>
                  <div class="text-brand-medium-gray text-sm">Proyectos Completados</div>
                </div>
              </div>
              <a routerLink="/nosotros" 
                 class="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy/90 text-brand-white font-semibold px-6 py-3 rounded-full transition-all">
                CONOCER MÁS
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <!-- Solutions with hover effects -->
      <section id="soluciones" class="py-24 bg-gradient-to-b from-brand-white via-brand-light-gray/10 to-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-1 bg-brand-light-blue/10 text-brand-light-blue text-sm font-medium rounded-full mb-4">
              Servicios
            </span>
            <h2 class="text-4xl font-bold text-brand-navy mb-4">
              <span class="bg-gradient-to-r from-brand-navy to-brand-light-blue bg-clip-text text-transparent">Soluciones</span> Empresariales
            </h2>
            <p class="text-brand-medium-gray max-w-2xl mx-auto">
              Ofrecemos una gama completa de servicios de telecomunicaciones diseñados para impulsar tu negocio.
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            @for (service of content().services; track service.title; let i = $index) {
              <div class="group relative">
                <div class="absolute -inset-0.5 bg-gradient-to-r from-brand-light-blue to-brand-navy rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div class="relative bg-brand-white rounded-2xl overflow-hidden shadow-lg">
                  <div class="h-48 overflow-hidden">
                    <img [src]="service.image" 
                         [alt]="service.title"
                         class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    <div class="absolute inset-0 bg-gradient-to-t from-brand-navy/80 to-transparent"></div>
                    <div class="absolute bottom-4 left-4">
                      <span class="text-brand-light-blue text-sm font-medium">0{{ i + 1 }}</span>
                    </div>
                  </div>
                  <div class="p-6">
                    <h3 class="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-light-blue transition-colors">
                      {{ service.title }}
                    </h3>
                    <p class="text-brand-medium-gray mb-4 text-sm leading-relaxed">{{ service.description }}</p>
                    <a [routerLink]="service.link" 
                       class="inline-flex items-center gap-2 text-brand-navy font-semibold hover:text-brand-light-blue transition-colors text-sm group/link">
                      VER MÁS
                      <svg class="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Brands with glass effect -->
      <section class="py-24 bg-brand-navy relative overflow-hidden">
        <div class="absolute inset-0 opacity-20">
          <div class="absolute top-10 left-10 w-64 h-64 bg-brand-light-blue/30 rounded-full blur-3xl"></div>
          <div class="absolute bottom-10 right-10 w-80 h-80 bg-brand-light-blue/20 rounded-full blur-3xl"></div>
        </div>
        <div class="max-w-7xl mx-auto px-4 relative">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-1 bg-brand-light-blue/20 text-brand-light-blue text-sm font-medium rounded-full mb-4">
              Alianzas
            </span>
            <h2 class="text-4xl font-bold text-brand-white mb-4">Marcas Premium</h2>
            <p class="text-brand-light-gray max-w-2xl mx-auto">
              Trabajamos con las mejores marcas del mercado mundial para garantizar calidad.
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            @for (brand of content().brands; track brand.name) {
              <div class="backdrop-blur-sm bg-brand-white/5 border border-brand-light-blue/20 rounded-xl p-6 flex flex-col items-center justify-center hover:bg-brand-white/10 hover:border-brand-light-blue/40 transition-all group">
                @if (brand.logoUrl) {
                  <img [src]="brand.logoUrl" 
                       [alt]="brand.name"
                       class="h-10 object-contain mb-3 brightness-0 invert opacity-70 group-hover:opacity-100 transition-all">
                } @else {
                  <div class="h-10 flex items-center justify-center mb-3">
                    <span class="text-2xl font-bold text-brand-light-blue/70">{{ brand.name.charAt(0) }}</span>
                  </div>
                }
                <span class="text-xs font-semibold text-brand-light-gray text-center">{{ brand.name }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Contact with gradient -->
      <section class="py-24 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-1 bg-brand-light-blue/10 text-brand-light-blue text-sm font-medium rounded-full mb-4">
              Contacto
            </span>
            <h2 class="text-4xl font-bold text-brand-navy mb-4">
              ¿Listo para <span class="bg-gradient-to-r from-brand-navy to-brand-light-blue bg-clip-text text-transparent">Comenzar</span>?
            </h2>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (contact of contactCards; track contact.title) {
              <div class="group backdrop-blur-sm bg-gradient-to-br from-brand-light-gray/10 to-brand-white border border-brand-light-gray/30 rounded-2xl p-6 hover:shadow-xl hover:border-brand-light-blue/50 transition-all">
                <div class="w-14 h-14 bg-gradient-to-br from-brand-navy to-brand-light-blue rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <span [innerHTML]="contact.icon"></span>
                </div>
                <h3 class="font-bold text-brand-navy mb-2 uppercase text-sm">{{ contact.title }}</h3>
                <p class="text-brand-medium-gray text-sm">{{ contact.value }}</p>
              </div>
            }
          </div>

          <div class="mt-12 text-center">
            <a routerLink="/contactenos" 
               class="inline-flex items-center gap-2 bg-gradient-to-r from-brand-navy to-brand-light-blue hover:from-brand-navy/90 hover:to-brand-light-blue/90 text-brand-white font-semibold px-8 py-4 rounded-full transition-all transform hover:scale-105">
              ENVIAR MENSAJE
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
              </svg>
            </a>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="bg-brand-navy text-brand-white">
        <div class="max-w-7xl mx-auto px-4 py-12">
          <div class="flex flex-col md:flex-row justify-between items-center gap-6">
            <div class="flex items-center gap-4">
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-10 brightness-0 invert">
              <span class="text-brand-light-gray text-sm">{{ content().company.description.slice(0, 50) }}...</span>
            </div>
            <div class="flex gap-4">
              <a href="#" class="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" class="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" class="w-10 h-10 bg-brand-white/10 rounded-full flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>
          <div class="border-t border-brand-white/10 mt-8 pt-8 text-center text-sm text-brand-light-gray">
            <p>©2021 ASV TELEFONICA - Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <!-- WhatsApp Button -->
      <a href="https://wa.me/51983453408" 
         target="_blank"
         class="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-green-600 text-brand-white p-4 rounded-full shadow-lg hover:shadow-xl hover:scale-110 transition-all z-50">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      <!-- Design Switcher -->
      <div class="fixed bottom-6 left-6 z-50">
        <div class="backdrop-blur-xl bg-brand-navy/90 border border-brand-light-blue/30 rounded-lg overflow-hidden">
          <div class="px-4 py-2 border-b border-brand-light-blue/20 text-xs font-semibold uppercase tracking-wider text-brand-light-blue">
            Diseños
          </div>
          <div class="flex flex-col">
            @for (i of [1,2,3,4,5]; track i) {
              <button (click)="switchDesign(i)" 
                      [class]="'px-4 py-2 text-sm transition-colors ' + (currentDesign() === i ? 'bg-brand-light-blue text-brand-navy font-semibold' : 'text-brand-white hover:bg-brand-light-blue/20')">
                /{{ i }}
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class Design2Component {
  private contentService = inject(ContentService);
  private router = inject(Router);

  content = this.contentService.siteContent;
  navItems = signal(this.contentService.getNavItems());
  localLogo = signal(this.contentService.getLocalLogoUrl());
  
  mobileMenuOpen = signal(false);
  currentDesign = signal(2);

  contactCards = [
    {
      title: 'Oficina',
      value: 'Calle Ines Huaylas Yupanqui Nro. 235 - San Miguel, Lima - Perú',
      icon: '<svg class="w-6 h-6 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
    },
    {
      title: 'Email',
      value: 'asv@asvtelefonica.com',
      icon: '<svg class="w-6 h-6 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>'
    },
    {
      title: 'Teléfono',
      value: '(01) 244-2656',
      icon: '<svg class="w-6 h-6 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>'
    },
    {
      title: 'WhatsApp',
      value: '983 453 408',
      icon: '<svg class="w-6 h-6 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>'
    }
  ];

  switchDesign(design: number) {
    this.router.navigate(['/' + design]);
  }
}
