import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-design-5',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-brand-white">
      <!-- Premium Header -->
      <header class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
              [class]="scrolled() ? 'bg-brand-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'">
        <div class="max-w-7xl mx-auto px-4 lg:px-8">
          <div class="flex justify-between items-center py-6">
            <a routerLink="/" class="flex items-center gap-4">
              <img [src]="localLogo()" alt="ASV Telefónica" 
                   [class]="scrolled() ? 'h-12' : 'h-12 brightness-0 invert'">
              <div class="hidden md:block" [class]="scrolled() ? 'border-brand-navy/30' : 'border-brand-white/30'">
                <div class="text-xs tracking-[0.3em] uppercase" [class]="scrolled() ? 'text-brand-navy/60' : 'text-brand-white/60'">Desde 1996</div>
              </div>
            </a>
            <nav class="hidden lg:flex items-center gap-12">
              @for (item of navItems(); track item.label) {
                <a [routerLink]="item.href" 
                   class="text-sm tracking-wider uppercase font-medium transition-colors"
                   [class]="scrolled() ? 'text-brand-navy hover:text-brand-light-blue' : 'text-brand-white/80 hover:text-brand-light-blue'">
                  {{ item.label }}
                </a>
              }
            </nav>
            <a [href]="'tel:' + content().contact.phone1" 
               class="hidden md:flex items-center gap-3 text-sm"
               [class]="scrolled() ? 'text-brand-navy' : 'text-brand-white'">
              <div class="w-10 h-10 rounded-full border flex items-center justify-center transition-colors"
                   [class]="scrolled() ? 'border-brand-navy/30 hover:border-brand-light-blue' : 'border-brand-white/30 hover:border-brand-light-blue'">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <span class="font-medium tracking-wide">{{ content().contact.phone1 }}</span>
            </a>
            <button (click)="mobileMenuOpen.set(!mobileMenuOpen())" class="lg:hidden p-2"
                    [class]="scrolled() ? 'text-brand-navy' : 'text-brand-white'">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>
      </header>

      @if (mobileMenuOpen()) {
        <div class="lg:hidden fixed inset-0 z-40 bg-brand-navy">
          <div class="flex flex-col items-center justify-center h-full gap-8">
            @for (item of navItems(); track item.label) {
              <a [routerLink]="item.href" 
                 (click)="mobileMenuOpen.set(false)"
                 class="text-2xl text-brand-white font-light tracking-widest hover:text-brand-light-blue transition-colors">
                {{ item.label }}
              </a>
            }
            <button (click)="mobileMenuOpen.set(false)" class="absolute top-6 right-6 text-brand-white">
              <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
        </div>
      }

      <!-- Premium Hero -->
      <section class="relative min-h-screen flex items-center">
        <div class="absolute inset-0 bg-brand-navy">
          <div class="absolute inset-0 bg-cover bg-center"
               style="background-image: url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920')"></div>
          <div class="absolute inset-0 bg-brand-navy/80"></div>
        </div>
        
        <div class="relative max-w-7xl mx-auto px-4 lg:px-8 py-32">
          <div class="max-w-3xl">
            <div class="flex items-center gap-4 mb-8">
              <div class="w-16 h-px bg-brand-light-blue"></div>
              <span class="text-brand-light-blue text-sm tracking-[0.3em] uppercase">Excelencia en Telecomunicaciones</span>
            </div>
            <h1 class="text-5xl lg:text-7xl font-light text-brand-white mb-8 leading-tight tracking-tight">
              Sistemas<br>
              <span class="font-medium">Eléctricos</span><br>
              y Redes
            </h1>
            <p class="text-lg text-brand-light-gray/80 mb-12 max-w-xl leading-relaxed">
              Más de un cuarto de siglo transformando la infraestructura de comunicaciones 
              de las empresas más exigentes del Perú.
            </p>
            <div class="flex flex-wrap gap-6">
              <a href="#soluciones" 
                 class="group inline-flex items-center gap-4 bg-brand-light-blue text-brand-navy font-medium px-8 py-4 tracking-wide transition-all hover:pr-10">
                DESCUBRIR MÁS
                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
              <a routerLink="/contactenos" 
                 class="inline-flex items-center gap-4 border border-brand-white/30 text-brand-white font-medium px-8 py-4 tracking-wide hover:border-brand-light-blue hover:text-brand-light-blue transition-all">
                CONTACTAR
              </a>
            </div>
          </div>
        </div>

        <div class="absolute bottom-12 left-1/2 -translate-x-1/2">
          <div class="flex flex-col items-center gap-2 text-brand-white/40">
            <span class="text-xs tracking-[0.3em] uppercase">Scroll</span>
            <div class="w-px h-12 bg-brand-white/20"></div>
          </div>
        </div>
      </section>

      <!-- Premium About -->
      <section class="py-32 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4 lg:px-8">
          <div class="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div class="flex items-center gap-4 mb-8">
                <div class="w-12 h-px bg-brand-navy"></div>
                <span class="text-brand-medium-gray text-xs tracking-[0.3em] uppercase">Nuestra Historia</span>
              </div>
              <h2 class="text-4xl lg:text-5xl font-light text-brand-navy mb-8 leading-tight">
                {{ content().company.yearsExperience }} Años de<br>
                <span class="font-medium">Distinción</span>
              </h2>
              <p class="text-brand-medium-gray mb-6 leading-relaxed">
                <strong class="text-brand-navy font-medium">{{ content().company.name }}</strong> 
                representa la excelencia en servicios de telecomunicaciones empresariales. 
                Desde 1996, hemos establecido estándares de calidad que definen la industria.
              </p>
              <p class="text-brand-medium-gray mb-12 leading-relaxed">
                Nuestro equipo de especialistas certificados ofrece soluciones que combinan 
                tecnología de vanguardia con un servicio personalizado de clase mundial.
              </p>
              <a routerLink="/nosotros" 
                 class="group inline-flex items-center gap-3 text-brand-navy font-medium tracking-wide hover:text-brand-light-blue transition-colors">
                CONOCER NUESTRA HISTORIA
                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
            <div class="relative">
              <div class="aspect-[4/5] overflow-hidden">
                <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800" 
                     alt="Telecomunicaciones" 
                     class="w-full h-full object-cover">
              </div>
              <div class="absolute -bottom-8 -left-8 bg-brand-navy p-8">
                <div class="text-5xl font-light text-brand-light-blue mb-2">{{ content().company.yearsExperience }}</div>
                <div class="text-brand-white text-sm tracking-[0.2em] uppercase">Años de Excelencia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Premium Solutions -->
      <section id="soluciones" class="py-32 bg-brand-light-gray/10">
        <div class="max-w-7xl mx-auto px-4 lg:px-8">
          <div class="text-center mb-20">
            <div class="flex items-center justify-center gap-4 mb-8">
              <div class="w-12 h-px bg-brand-navy"></div>
              <span class="text-brand-medium-gray text-xs tracking-[0.3em] uppercase">Servicios Exclusivos</span>
              <div class="w-12 h-px bg-brand-navy"></div>
            </div>
            <h2 class="text-4xl lg:text-5xl font-light text-brand-navy">
              Soluciones <span class="font-medium">Premium</span>
            </h2>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            @for (service of content().services; track service.title; let i = $index) {
              <div class="group relative bg-brand-white overflow-hidden">
                <div class="aspect-[3/2] overflow-hidden">
                  <img [src]="service.image" 
                       [alt]="service.title"
                       class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700">
                </div>
                <div class="p-8">
                  <div class="text-brand-light-blue text-xs tracking-[0.2em] mb-4">0{{ i + 1 }}</div>
                  <h3 class="text-xl font-medium text-brand-navy mb-4 tracking-wide">{{ service.title }}</h3>
                  <p class="text-brand-medium-gray mb-6 leading-relaxed text-sm">{{ service.description }}</p>
                  <a [routerLink]="service.link" 
                     class="group/link inline-flex items-center gap-2 text-brand-navy text-sm tracking-wide hover:text-brand-light-blue transition-colors">
                    EXPLORAR
                    <svg class="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                    </svg>
                  </a>
                </div>
                <div class="absolute bottom-0 left-0 w-full h-0.5 bg-brand-light-blue transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Premium Brands -->
      <section class="py-32 bg-brand-navy">
        <div class="max-w-7xl mx-auto px-4 lg:px-8">
          <div class="text-center mb-16">
            <div class="flex items-center justify-center gap-4 mb-8">
              <div class="w-12 h-px bg-brand-light-blue"></div>
              <span class="text-brand-light-gray text-xs tracking-[0.3em] uppercase">Alianzas Estratégicas</span>
              <div class="w-12 h-px bg-brand-light-blue"></div>
            </div>
            <h2 class="text-3xl lg:text-4xl font-light text-brand-white">
              Marcas de <span class="font-medium">Distinción</span>
            </h2>
          </div>

          <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8">
            @for (brand of content().brands; track brand.name) {
              <div class="flex flex-col items-center justify-center py-4 opacity-60 hover:opacity-100 transition-opacity">
                @if (brand.logoUrl) {
                  <img [src]="brand.logoUrl" 
                       [alt]="brand.name"
                       class="h-8 object-contain brightness-0 invert">
                } @else {
                  <div class="h-8 flex items-center justify-center">
                    <span class="text-xl font-light text-brand-white">{{ brand.name.charAt(0) }}</span>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Premium Contact -->
      <section class="py-32 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4 lg:px-8">
          <div class="grid lg:grid-cols-2 gap-16">
            <div>
              <div class="flex items-center gap-4 mb-8">
                <div class="w-12 h-px bg-brand-navy"></div>
                <span class="text-brand-medium-gray text-xs tracking-[0.3em] uppercase">Contacto</span>
              </div>
              <h2 class="text-4xl lg:text-5xl font-light text-brand-navy mb-8">
                Iniciemos una<br>
                <span class="font-medium">Conversación</span>
              </h2>
              <p class="text-brand-medium-gray mb-12 leading-relaxed">
                Nuestro equipo de consultores está listo para entender sus necesidades 
                y diseñar soluciones a la medida de su organización.
              </p>
              <a routerLink="/contactenos" 
                 class="group inline-flex items-center gap-4 bg-brand-navy text-brand-white font-medium px-8 py-4 tracking-wide transition-all hover:pr-10">
                SOLICITAR CONSULTA
                <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                </svg>
              </a>
            </div>
            <div class="grid grid-cols-2 gap-8">
              @for (contact of contactData; track contact.label) {
                <div class="border-t border-brand-light-gray pt-6">
                  <div class="text-brand-light-blue text-xs tracking-[0.2em] uppercase mb-3">{{ contact.label }}</div>
                  <div class="text-brand-navy font-medium">{{ contact.value }}</div>
                </div>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- Premium Footer -->
      <footer class="bg-brand-navy py-16">
        <div class="max-w-7xl mx-auto px-4 lg:px-8">
          <div class="grid md:grid-cols-4 gap-12 mb-16">
            <div class="md:col-span-2">
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-12 brightness-0 invert mb-6">
              <p class="text-brand-light-gray/60 max-w-md leading-relaxed">
                Excelencia en telecomunicaciones empresariales desde 1996. 
                Transformamos la infraestructura de comunicaciones de las organizaciones más exigentes.
              </p>
            </div>
            <div>
              <div class="text-brand-light-blue text-xs tracking-[0.2em] uppercase mb-6">Navegación</div>
              <nav class="space-y-4">
                <a routerLink="/" class="block text-brand-light-gray/60 hover:text-brand-white transition-colors text-sm tracking-wide">Inicio</a>
                <a routerLink="/nosotros" class="block text-brand-light-gray/60 hover:text-brand-white transition-colors text-sm tracking-wide">Nosotros</a>
                <a href="#soluciones" class="block text-brand-light-gray/60 hover:text-brand-white transition-colors text-sm tracking-wide">Servicios</a>
                <a routerLink="/contactenos" class="block text-brand-light-gray/60 hover:text-brand-white transition-colors text-sm tracking-wide">Contacto</a>
              </nav>
            </div>
            <div>
              <div class="text-brand-light-blue text-xs tracking-[0.2em] uppercase mb-6">Síguenos</div>
              <div class="flex gap-4">
                <a href="#" class="w-10 h-10 border border-brand-light-gray/20 flex items-center justify-center text-brand-light-gray/60 hover:border-brand-light-blue hover:text-brand-light-blue transition-colors">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 border border-brand-light-gray/20 flex items-center justify-center text-brand-light-gray/60 hover:border-brand-light-blue hover:text-brand-light-blue transition-colors">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 border border-brand-light-gray/20 flex items-center justify-center text-brand-light-gray/60 hover:border-brand-light-blue hover:text-brand-light-blue transition-colors">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
          </div>
          <div class="border-t border-brand-light-gray/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p class="text-brand-light-gray/40 text-sm tracking-wide">©2021 ASV TELEFONICA. Todos los derechos reservados.</p>
            <p class="text-brand-light-gray/40 text-sm tracking-wide">Diseñado con excelencia</p>
          </div>
        </div>
      </footer>

      <!-- WhatsApp Button -->
      <a href="https://wa.me/51983453408" 
         target="_blank"
         class="fixed bottom-6 right-6 bg-brand-light-blue text-brand-navy p-4 shadow-lg hover:shadow-xl transition-all z-50 group">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      <!-- Design Switcher -->
      <div class="fixed bottom-6 left-6 z-50">
        <div class="bg-brand-navy border border-brand-light-gray/20 overflow-hidden">
          <div class="px-4 py-2 border-b border-brand-light-gray/20 text-xs tracking-[0.2em] uppercase text-brand-light-blue">
            Diseños
          </div>
          <div class="flex flex-col">
            @for (i of [1,2,3,4,5]; track i) {
              <button (click)="switchDesign(i)" 
                      [class]="'px-4 py-2 text-sm tracking-wide transition-colors ' + (currentDesign() === i ? 'bg-brand-light-blue text-brand-navy' : 'text-brand-light-gray/60 hover:text-brand-white')">
                /{{ i }}
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class Design5Component {
  private contentService = inject(ContentService);
  private router = inject(Router);

  content = this.contentService.siteContent;
  navItems = signal(this.contentService.getNavItems());
  localLogo = signal(this.contentService.getLocalLogoUrl());
  
  scrolled = signal(false);
  mobileMenuOpen = signal(false);
  currentDesign = signal(5);

  contactData = [
    {
      label: 'OFICINA',
      value: 'San Miguel, Lima'
    },
    {
      label: 'TELÉFONO',
      value: '(01) 244-2656'
    },
    {
      label: 'EMAIL',
      value: 'asv@asvtelefonica.com'
    },
    {
      label: 'WHATSAPP',
      value: '983 453 408'
    }
  ];

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.scrolled.set(window.scrollY > 100);
      });
    }
  }

  switchDesign(design: number) {
    this.router.navigate(['/' + design]);
  }
}
