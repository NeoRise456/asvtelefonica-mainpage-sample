import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-design-3',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-brand-white">
      <!-- Industrial Header -->
      <header class="bg-brand-navy border-b-4 border-brand-light-gray">
        <div class="max-w-7xl mx-auto">
          <div class="flex justify-between items-center px-4 py-3 border-b border-brand-light-gray/30">
            <span class="text-brand-light-gray text-sm font-mono">ASV TELEFONICA | EST. 1996</span>
            <div class="flex items-center gap-6 text-brand-light-gray text-sm">
              <span class="font-mono">LIMA, PERU</span>
              <span class="font-mono">{{ content().contact.phone1 }}</span>
            </div>
          </div>
          <div class="flex justify-between items-center px-4 py-4">
            <a routerLink="/" class="flex items-center gap-4">
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-12 brightness-0 invert">
              <div class="hidden sm:block border-l-2 border-brand-light-gray pl-4">
                <div class="text-brand-white font-bold">TELECOMUNICACIONES</div>
                <div class="text-brand-light-gray text-xs font-mono">Y REDES INDUSTRIALES</div>
              </div>
            </a>
            <nav class="hidden lg:flex items-center">
              @for (item of navItems(); track item.label; let last = $last) {
                <a [routerLink]="item.href" 
                   class="px-6 py-2 text-brand-white font-medium text-sm hover:text-brand-light-blue border-r border-brand-light-gray/30 last:border-r-0">
                  {{ item.label }}
                </a>
              }
            </nav>
            <button (click)="mobileMenuOpen.set(!mobileMenuOpen())" class="lg:hidden text-brand-white">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      @if (mobileMenuOpen()) {
        <div class="lg:hidden bg-brand-navy border-b border-brand-light-gray/30">
          <nav class="max-w-7xl mx-auto px-4 py-4">
            @for (item of navItems(); track item.label) {
              <a [routerLink]="item.href" 
                 (click)="mobileMenuOpen.set(false)"
                 class="block py-3 text-brand-white font-medium border-b border-brand-light-gray/30">
                {{ item.label }}
              </a>
            }
          </nav>
        </div>
      }

      <!-- Grid Hero -->
      <section class="bg-brand-navy">
        <div class="grid lg:grid-cols-3">
          <div class="lg:col-span-2 p-8 lg:p-16 border-r border-brand-light-gray/20">
            <div class="inline-block px-3 py-1 bg-brand-light-blue/20 text-brand-light-blue text-xs font-mono mb-6">
              // INFRAESTRUCTURA CRITICA
            </div>
            <h1 class="text-4xl lg:text-5xl font-bold text-brand-white mb-6 leading-tight">
              SISTEMAS ELÉCTRICOS,<br>
              ESTABILIZADORES, UPS
            </h1>
            <p class="text-brand-light-gray mb-8 max-w-xl">
              Soluciones robustas de telecomunicaciones para infraestructura empresarial crítica. 
              Especificaciones técnicas certificadas y soporte especializado.
            </p>
            <div class="flex flex-wrap gap-4">
              <a href="#soluciones" 
                 class="inline-flex items-center gap-2 bg-brand-light-blue text-brand-navy font-bold px-6 py-3 hover:bg-brand-light-blue/90 transition-colors">
                VER ESPECIFICACIONES
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
          </div>
          <div class="bg-brand-light-gray/10 p-8 lg:p-16 flex flex-col justify-center">
            <div class="border-2 border-brand-light-gray/30 p-8">
              <div class="text-6xl font-bold text-brand-light-blue font-mono">{{ content().company.yearsExperience }}</div>
              <div class="text-brand-light-gray text-sm mt-2 font-mono">AÑOS DE EXPERIENCIA</div>
              <div class="w-full h-1 bg-brand-light-blue/30 mt-4"></div>
              <div class="grid grid-cols-2 gap-4 mt-6 text-sm">
                <div>
                  <div class="text-brand-light-blue font-mono">500+</div>
                  <div class="text-brand-light-gray text-xs">Proyectos</div>
                </div>
                <div>
                  <div class="text-brand-light-blue font-mono">100+</div>
                  <div class="text-brand-light-gray text-xs">Clientes</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Data Dashboard About -->
      <section class="py-16 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="grid lg:grid-cols-4 gap-6 mb-12">
            <div class="lg:col-span-3">
              <div class="inline-block px-3 py-1 bg-brand-light-gray/20 text-brand-medium-gray text-xs font-mono mb-4">
                // NOSOTROS
              </div>
              <h2 class="text-3xl font-bold text-brand-navy mb-6">PERFIL EMPRESARIAL</h2>
              <p class="text-brand-medium-gray mb-4">
                <strong class="text-brand-navy">{{ content().company.name }}</strong> {{ content().company.description }}
              </p>
              <p class="text-brand-medium-gray">
                Nuestro departamento de servicio técnico cuenta con personal altamente calificado, 
                con más de {{ content().company.yearsExperience }} años de Experiencia en el área de las Telecomunicaciones y Redes.
              </p>
            </div>
            <div class="bg-brand-light-gray/10 border border-brand-light-gray/30 p-6">
              <div class="text-brand-light-blue font-mono text-sm mb-4">CERTIFICACIONES</div>
              <div class="space-y-3">
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span class="text-brand-medium-gray text-sm">Fibra Óptica</span>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span class="text-brand-medium-gray text-sm">Cableado Estructurado</span>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span class="text-brand-medium-gray text-sm">CCTV y Seguridad</span>
                </div>
                <div class="flex items-center gap-2">
                  <svg class="w-4 h-4 text-brand-light-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                  </svg>
                  <span class="text-brand-medium-gray text-sm">Sistemas Eléctricos</span>
                </div>
              </div>
            </div>
          </div>

          <div class="grid md:grid-cols-3 gap-6">
            @for (item of missionItems; track item.title) {
              <div class="border-t-2 border-brand-light-blue bg-brand-light-gray/5 p-6">
                <div class="text-brand-light-blue mb-3">
                  <span [innerHTML]="item.icon"></span>
                </div>
                <h3 class="font-bold text-brand-navy mb-2">{{ item.title }}</h3>
                <p class="text-brand-medium-gray text-sm">{{ item.description }}</p>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Solutions Grid -->
      <section id="soluciones" class="py-16 bg-brand-light-gray/10">
        <div class="max-w-7xl mx-auto px-4">
          <div class="flex items-center gap-4 mb-8">
            <div class="w-1 h-8 bg-brand-light-blue"></div>
            <div>
              <div class="text-brand-medium-gray text-xs font-mono">// SERVICIOS</div>
              <h2 class="text-2xl font-bold text-brand-navy">CATÁLOGO DE SOLUCIONES</h2>
            </div>
          </div>

          <div class="grid md:grid-cols-3 gap-6">
            @for (service of content().services; track service.title; let i = $index) {
              <div class="bg-brand-white border border-brand-light-gray/30 overflow-hidden hover:border-brand-light-blue transition-colors">
                <div class="h-40 overflow-hidden relative">
                  <img [src]="service.image" 
                       [alt]="service.title"
                       class="w-full h-full object-cover grayscale hover:grayscale-0 transition-all">
                  <div class="absolute top-4 left-4 bg-brand-navy text-brand-light-blue px-2 py-1 text-xs font-mono">
                    SRV-{{ '00' + (i + 1) }}
                  </div>
                </div>
                <div class="p-6">
                  <h3 class="font-bold text-brand-navy mb-2 text-sm uppercase">{{ service.title }}</h3>
                  <p class="text-brand-medium-gray text-sm mb-4 leading-relaxed">{{ service.description }}</p>
                  <a [routerLink]="service.link" 
                     class="inline-flex items-center gap-2 text-brand-light-blue font-medium text-sm hover:text-brand-navy transition-colors">
                    VER DETALLES
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                  </a>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Brands Grid -->
      <section class="py-16 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="flex items-center gap-4 mb-8">
            <div class="w-1 h-8 bg-brand-light-blue"></div>
            <div>
              <div class="text-brand-medium-gray text-xs font-mono">// ALIANZAS</div>
              <h2 class="text-2xl font-bold text-brand-navy">PROVEEDORES CERTIFICADOS</h2>
            </div>
          </div>

          <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            @for (brand of content().brands; track brand.name) {
              <div class="border border-brand-light-gray/30 p-4 flex flex-col items-center justify-center hover:border-brand-light-blue transition-colors">
                @if (brand.logoUrl) {
                  <img [src]="brand.logoUrl" 
                       [alt]="brand.name"
                       class="h-8 object-contain mb-2 grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all">
                } @else {
                  <div class="h-8 flex items-center justify-center mb-2">
                    <span class="text-xl font-bold text-brand-medium-gray/50">{{ brand.name.charAt(0) }}</span>
                  </div>
                }
                <span class="text-xs text-brand-medium-gray text-center font-mono">{{ brand.name }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Contact Grid -->
      <section class="py-16 bg-brand-light-gray/10">
        <div class="max-w-7xl mx-auto px-4">
          <div class="flex items-center gap-4 mb-8">
            <div class="w-1 h-8 bg-brand-light-blue"></div>
            <div>
              <div class="text-brand-medium-gray text-xs font-mono">// CONTACTO</div>
              <h2 class="text-2xl font-bold text-brand-navy">DATOS DE CONTACTO</h2>
            </div>
          </div>

          <div class="grid md:grid-cols-4 gap-4">
            @for (contact of contactData; track contact.label) {
              <div class="bg-brand-white border border-brand-light-gray/30 p-6">
                <div class="text-brand-light-blue mb-2">
                  <span [innerHTML]="contact.icon"></span>
                </div>
                <div class="text-brand-medium-gray text-xs font-mono mb-1">{{ contact.label }}</div>
                <div class="text-brand-navy text-sm font-medium">{{ contact.value }}</div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="bg-brand-navy border-t-4 border-brand-light-gray">
        <div class="max-w-7xl mx-auto px-4 py-8">
          <div class="grid md:grid-cols-4 gap-8">
            <div>
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-10 brightness-0 invert mb-4">
              <p class="text-brand-light-gray text-sm">
                Asesoría, Servicio y Venta de Equipos para Telecomunicaciones y Redes.
              </p>
            </div>
            <div>
              <div class="text-brand-light-blue text-xs font-mono mb-4">NAVEGACIÓN</div>
              <nav class="space-y-2">
                <a routerLink="/" class="block text-brand-light-gray text-sm hover:text-brand-light-blue">Inicio</a>
                <a routerLink="/nosotros" class="block text-brand-light-gray text-sm hover:text-brand-light-blue">Nosotros</a>
                <a routerLink="/contactenos" class="block text-brand-light-gray text-sm hover:text-brand-light-blue">Contacto</a>
              </nav>
            </div>
            <div>
              <div class="text-brand-light-blue text-xs font-mono mb-4">CONTACTO</div>
              <div class="space-y-2 text-brand-light-gray text-sm">
                <p>{{ content().contact.phone1 }}</p>
                <p>{{ content().contact.whatsapp }}</p>
                <p>{{ content().contact.email }}</p>
              </div>
            </div>
            <div>
              <div class="text-brand-light-blue text-xs font-mono mb-4">REDES SOCIALES</div>
              <div class="flex gap-3">
                <a href="#" class="w-8 h-8 bg-brand-light-gray/10 flex items-center justify-center text-brand-light-gray hover:text-brand-light-blue transition-colors">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" class="w-8 h-8 bg-brand-light-gray/10 flex items-center justify-center text-brand-light-gray hover:text-brand-light-blue transition-colors">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" class="w-8 h-8 bg-brand-light-gray/10 flex items-center justify-center text-brand-light-gray hover:text-brand-light-blue transition-colors">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="border-t border-brand-light-gray/30 mt-8 pt-8 text-center">
            <p class="text-brand-light-gray text-xs font-mono">©2021 ASV TELEFONICA - TODOS LOS DERECHOS RESERVADOS</p>
          </div>
        </div>
      </footer>

      <!-- WhatsApp Button -->
      <a href="https://wa.me/51983453408" 
         target="_blank"
         class="fixed bottom-6 right-6 bg-green-500 text-brand-white p-4 shadow-lg hover:bg-green-600 transition-colors z-50">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      <!-- Design Switcher -->
      <div class="fixed bottom-6 left-6 z-50">
        <div class="bg-brand-navy border border-brand-light-gray/30 overflow-hidden">
          <div class="px-4 py-2 border-b border-brand-light-gray/30 text-xs font-mono text-brand-light-blue">
            DISEÑOS
          </div>
          <div class="flex flex-col">
            @for (i of [1,2,3,4,5]; track i) {
              <button (click)="switchDesign(i)" 
                      [class]="'px-4 py-2 text-sm font-mono transition-colors ' + (currentDesign() === i ? 'bg-brand-light-blue text-brand-navy' : 'text-brand-light-gray hover:bg-brand-light-gray/10')">
                /{{ i }}
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class Design3Component {
  private contentService = inject(ContentService);
  private router = inject(Router);

  content = this.contentService.siteContent;
  navItems = signal(this.contentService.getNavItems());
  localLogo = signal(this.contentService.getLocalLogoUrl());
  
  mobileMenuOpen = signal(false);
  currentDesign = signal(3);

  missionItems = [
    {
      title: 'MISIÓN',
      description: 'Brindar servicios y soluciones de alta tecnología, que faciliten las operaciones productivas y administrativas de nuestros clientes.',
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke-width="2"/><circle cx="12" cy="12" r="6" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>'
    },
    {
      title: 'VISIÓN',
      description: 'Ser considerados a nivel nacional, como una empresa que ofrece servicios y soluciones de alta tecnología con calidad y valor agregado.',
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>'
    },
    {
      title: 'COMPROMISO',
      description: 'Promover el éxito de nuestros clientes con soluciones adecuadas a sus necesidades, basados en el mejoramiento continuo.',
      icon: '<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>'
    }
  ];

  contactData = [
    {
      label: 'OFICINA',
      value: 'Calle Ines Huaylas Yupanqui Nro. 235 - San Miguel, Lima - Perú',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>'
    },
    {
      label: 'EMAIL',
      value: 'asv@asvtelefonica.com',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>'
    },
    {
      label: 'TELÉFONO',
      value: '(01) 244-2656',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>'
    },
    {
      label: 'WHATSAPP',
      value: '983 453 408',
      icon: '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>'
    }
  ];

  switchDesign(design: number) {
    this.router.navigate(['/' + design]);
  }
}
