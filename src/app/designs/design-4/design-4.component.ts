import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { ContentService } from '../../core/services/content.service';

@Component({
  selector: 'app-design-4',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="min-h-screen bg-brand-white">
      <!-- Friendly Header -->
      <header class="sticky top-0 z-50 bg-brand-white shadow-sm">
        <div class="max-w-7xl mx-auto px-4">
          <div class="flex justify-between items-center py-4">
            <a routerLink="/" class="flex items-center gap-3">
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-12">
            </a>
            <nav class="hidden lg:flex items-center gap-8">
              @for (item of navItems(); track item.label) {
                <a [routerLink]="item.href" 
                   class="text-brand-medium-gray hover:text-brand-light-blue transition-colors font-medium">
                  {{ item.label }}
                </a>
              }
            </nav>
            <div class="flex items-center gap-4">
              <a [href]="'tel:' + content().contact.phone1" 
                 class="hidden md:flex items-center gap-2 bg-brand-light-blue text-brand-white px-5 py-2.5 rounded-full font-medium hover:bg-brand-light-blue/90 transition-colors">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
                {{ content().contact.phone1 }}
              </a>
              <button (click)="mobileMenuOpen.set(!mobileMenuOpen())" class="lg:hidden p-2 text-brand-navy">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        @if (mobileMenuOpen()) {
          <div class="lg:hidden bg-brand-white border-t">
            <nav class="max-w-7xl mx-auto px-4 py-4">
              @for (item of navItems(); track item.label) {
                <a [routerLink]="item.href" 
                   (click)="mobileMenuOpen.set(false)"
                   class="block py-3 text-brand-navy font-medium border-b border-brand-light-gray/20">
                  {{ item.label }}
                </a>
              }
            </nav>
          </div>
        }
      </header>

      <!-- Hero with soft curves -->
      <section class="relative py-20 lg:py-32 overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-brand-light-blue/10 via-brand-white to-brand-light-blue/5"></div>
        <div class="absolute top-0 right-0 w-96 h-96 bg-brand-light-blue/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div class="absolute bottom-0 left-0 w-80 h-80 bg-brand-navy/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        
        <div class="relative max-w-7xl mx-auto px-4">
          <div class="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div class="inline-flex items-center gap-2 bg-brand-light-blue/20 text-brand-navy px-4 py-2 rounded-full mb-6">
                <span class="text-2xl">👋</span>
                <span class="font-medium">Hola, ¿cómo podemos ayudarte?</span>
              </div>
              <h1 class="text-4xl lg:text-5xl font-bold text-brand-navy mb-6 leading-tight">
                Soluciones de<br>
                <span class="text-brand-light-blue">Telecomunicaciones</span><br>
                para tu empresa
              </h1>
              <p class="text-lg text-brand-medium-gray mb-8">
                Con más de {{ content().company.yearsExperience }} años de experiencia, 
                ayudamos a empresas como la tuya a conectarse mejor. ¡Hablemos!
              </p>
              <div class="flex flex-wrap gap-4">
                <a href="#soluciones" 
                   class="inline-flex items-center gap-2 bg-brand-light-blue hover:bg-brand-light-blue/90 text-brand-white font-semibold px-8 py-4 rounded-2xl transition-all hover:shadow-lg">
                  Ver Servicios
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </a>
                <a routerLink="/contactenos" 
                   class="inline-flex items-center gap-2 border-2 border-brand-navy text-brand-navy hover:bg-brand-navy hover:text-brand-white font-semibold px-8 py-4 rounded-2xl transition-all">
                  Contáctanos
                </a>
              </div>
            </div>
            <div class="relative">
              <div class="bg-brand-navy rounded-3xl p-8 text-center transform hover:scale-105 transition-transform">
                <div class="text-7xl mb-4">🏆</div>
                <div class="text-5xl font-bold text-brand-light-blue mb-2">{{ content().company.yearsExperience }}+</div>
                <div class="text-brand-white text-lg">Años de Experiencia</div>
                <div class="mt-6 flex justify-center gap-4">
                  <div class="text-center">
                    <div class="text-2xl font-bold text-brand-light-blue">500+</div>
                    <div class="text-brand-light-gray text-sm">Proyectos</div>
                  </div>
                  <div class="w-px bg-brand-light-gray/30"></div>
                  <div class="text-center">
                    <div class="text-2xl font-bold text-brand-light-blue">100+</div>
                    <div class="text-brand-light-gray text-sm">Clientes</div>
                  </div>
                </div>
              </div>
              <div class="absolute -top-4 -right-4 w-20 h-20 bg-brand-light-blue rounded-2xl flex items-center justify-center text-3xl animate-bounce">
                ⭐
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- About with friendly cards -->
      <section class="py-20 bg-brand-light-gray/10">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-1 bg-brand-light-blue/20 text-brand-navy text-sm font-medium rounded-full mb-4">
              ¿Por qué elegirnos?
            </span>
            <h2 class="text-3xl lg:text-4xl font-bold text-brand-navy mb-4">
              Tu Socio en Telecomunicaciones
            </h2>
            <p class="text-brand-medium-gray max-w-2xl mx-auto">
              En ASV Telefónica nos importa tu negocio. Por eso, ofrecemos soluciones personalizadas 
              que se adaptan a tus necesidades específicas.
            </p>
          </div>

          <div class="grid md:grid-cols-3 gap-8 mb-12">
            @for (item of whyUsItems; track item.title) {
              <div class="bg-brand-white rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div class="w-16 h-16 bg-brand-light-blue/20 rounded-2xl flex items-center justify-center mx-auto mb-6 text-3xl">
                  {{ item.emoji }}
                </div>
                <h3 class="text-xl font-bold text-brand-navy mb-3">{{ item.title }}</h3>
                <p class="text-brand-medium-gray">{{ item.description }}</p>
              </div>
            }
          </div>

          <div class="bg-brand-white rounded-3xl p-8 lg:p-12 shadow-lg">
            <div class="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 class="text-2xl font-bold text-brand-navy mb-4">{{ content().company.name }}</h3>
                <p class="text-brand-medium-gray mb-6">{{ content().company.description }}</p>
                <a routerLink="/nosotros" 
                   class="inline-flex items-center gap-2 text-brand-light-blue font-semibold hover:text-brand-navy transition-colors">
                  Conoce más sobre nosotros
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                  </svg>
                </a>
              </div>
              <div>
                <img src="https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800" 
                     alt="Equipo" 
                     class="rounded-2xl shadow-lg">
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Solutions with friendly cards -->
      <section id="soluciones" class="py-20 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-1 bg-brand-light-blue/20 text-brand-navy text-sm font-medium rounded-full mb-4">
              Nuestros Servicios
            </span>
            <h2 class="text-3xl lg:text-4xl font-bold text-brand-navy mb-4">
              ¿Qué podemos hacer por ti?
            </h2>
          </div>

          <div class="grid md:grid-cols-3 gap-8">
            @for (service of content().services; track service.title; let i = $index) {
              <div class="group bg-brand-light-gray/5 hover:bg-brand-white rounded-3xl overflow-hidden border-2 border-transparent hover:border-brand-light-blue transition-all hover:shadow-xl">
                <div class="h-52 overflow-hidden">
                  <img [src]="service.image" 
                       [alt]="service.title"
                       class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                </div>
                <div class="p-8">
                  <div class="w-12 h-12 bg-brand-light-blue rounded-2xl flex items-center justify-center mb-4 text-2xl">
                    {{ serviceEmojis[i] }}
                  </div>
                  <h3 class="text-xl font-bold text-brand-navy mb-3">{{ service.title }}</h3>
                  <p class="text-brand-medium-gray mb-6">{{ service.description }}</p>
                  <a [routerLink]="service.link" 
                     class="inline-flex items-center gap-2 bg-brand-light-blue/10 hover:bg-brand-light-blue text-brand-light-blue hover:text-brand-white font-semibold px-5 py-2.5 rounded-full transition-all">
                    Más información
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

      <!-- Brands with friendly look -->
      <section class="py-20 bg-brand-light-gray/10">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-12">
            <span class="inline-block px-4 py-1 bg-brand-light-blue/20 text-brand-navy text-sm font-medium rounded-full mb-4">
              Confían en nosotros
            </span>
            <h2 class="text-3xl font-bold text-brand-navy mb-4">
              Trabajamos con las mejores marcas
            </h2>
            <p class="text-brand-medium-gray max-w-2xl mx-auto">
              Tu tranquilidad es nuestra prioridad. Por eso trabajamos solo con marcas de calidad comprobada.
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            @for (brand of content().brands; track brand.name) {
              <div class="bg-brand-white rounded-2xl p-6 flex flex-col items-center justify-center shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
                @if (brand.logoUrl) {
                  <img [src]="brand.logoUrl" 
                       [alt]="brand.name"
                       class="h-10 object-contain mb-3 opacity-70 hover:opacity-100 transition-opacity">
                } @else {
                  <div class="h-10 flex items-center justify-center mb-3">
                    <span class="text-2xl font-bold text-brand-light-blue/50">{{ brand.name.charAt(0) }}</span>
                  </div>
                }
                <span class="text-xs text-brand-medium-gray text-center font-medium">{{ brand.name }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Contact with friendly design -->
      <section class="py-20 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4">
          <div class="text-center mb-16">
            <span class="inline-block px-4 py-1 bg-brand-light-blue/20 text-brand-navy text-sm font-medium rounded-full mb-4">
              ¡Hablemos!
            </span>
            <h2 class="text-3xl lg:text-4xl font-bold text-brand-navy mb-4">
              ¿Listo para comenzar?
            </h2>
            <p class="text-brand-medium-gray max-w-xl mx-auto">
              Estamos aquí para ayudarte. Contáctanos y te responderemos lo antes posible.
            </p>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (contact of contactCards; track contact.title) {
              <a [href]="contact.link" 
                 class="bg-brand-light-gray/5 hover:bg-brand-light-blue/10 rounded-3xl p-6 text-center transition-all hover:-translate-y-1 border-2 border-transparent hover:border-brand-light-blue">
                <div class="w-14 h-14 bg-brand-light-blue rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl">
                  {{ contact.emoji }}
                </div>
                <h3 class="font-bold text-brand-navy mb-1">{{ contact.title }}</h3>
                <p class="text-brand-medium-gray text-sm">{{ contact.value }}</p>
              </a>
            }
          </div>

          <div class="mt-12 text-center">
            <a routerLink="/contactenos" 
               class="inline-flex items-center gap-2 bg-brand-navy hover:bg-brand-navy/90 text-brand-white font-semibold px-8 py-4 rounded-2xl transition-all hover:shadow-lg">
              Enviar mensaje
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
          <div class="grid md:grid-cols-4 gap-8">
            <div>
              <img [src]="localLogo()" alt="ASV Telefónica" class="h-12 brightness-0 invert mb-4">
              <p class="text-brand-light-gray text-sm mb-4">
                Tu socio de confianza en telecomunicaciones empresariales.
              </p>
              <div class="flex gap-3">
                <a href="#" class="w-10 h-10 bg-brand-light-blue/20 rounded-xl flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 bg-brand-light-blue/20 rounded-xl flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" class="w-10 h-10 bg-brand-light-blue/20 rounded-xl flex items-center justify-center hover:bg-brand-light-blue transition-colors">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 class="font-bold mb-4">Navegación</h4>
              <nav class="space-y-2">
                <a routerLink="/" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Inicio</a>
                <a routerLink="/nosotros" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Nosotros</a>
                <a href="#soluciones" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Servicios</a>
                <a routerLink="/contactenos" class="block text-brand-light-gray hover:text-brand-light-blue transition-colors text-sm">Contacto</a>
              </nav>
            </div>
            <div>
              <h4 class="font-bold mb-4">Contacto</h4>
              <div class="space-y-2 text-sm text-brand-light-gray">
                <p>{{ content().contact.address }}</p>
                <p>{{ content().contact.phone1 }}</p>
                <p>{{ content().contact.email }}</p>
              </div>
            </div>
            <div>
              <h4 class="font-bold mb-4">Horario</h4>
              <div class="space-y-2 text-sm text-brand-light-gray">
                <p>Lunes - Viernes</p>
                <p class="text-brand-light-blue font-medium">9:00 AM - 6:00 PM</p>
                <p class="mt-4">Sábados</p>
                <p class="text-brand-light-blue font-medium">9:00 AM - 1:00 PM</p>
              </div>
            </div>
          </div>
          <div class="border-t border-brand-light-gray/20 mt-8 pt-8 text-center text-sm text-brand-light-gray">
            <p>©2021 ASV TELEFONICA - Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <!-- WhatsApp Button -->
      <a href="https://wa.me/51983453408" 
         target="_blank"
         class="fixed bottom-6 right-6 bg-green-500 text-brand-white p-4 rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all z-50">
        <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      <!-- Design Switcher -->
      <div class="fixed bottom-6 left-6 z-50">
        <div class="bg-brand-navy rounded-2xl shadow-lg overflow-hidden">
          <div class="px-4 py-2 border-b border-brand-light-gray/20 text-xs font-semibold text-brand-light-blue">
            Diseños
          </div>
          <div class="flex flex-col">
            @for (i of [1,2,3,4,5]; track i) {
              <button (click)="switchDesign(i)" 
                      [class]="'px-4 py-2 text-sm font-medium transition-colors ' + (currentDesign() === i ? 'bg-brand-light-blue text-brand-navy' : 'text-brand-white hover:bg-brand-light-blue/20')">
                /{{ i }}
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  `
})
export class Design4Component {
  private contentService = inject(ContentService);
  private router = inject(Router);

  content = this.contentService.siteContent;
  navItems = signal(this.contentService.getNavItems());
  localLogo = signal(this.contentService.getLocalLogoUrl());
  
  mobileMenuOpen = signal(false);
  currentDesign = signal(4);

  serviceEmojis = ['📱', '💻', '🔧'];

  whyUsItems = [
    {
      emoji: '🎯',
      title: 'Experiencia Comprobada',
      description: 'Más de 28 años resolviendo necesidades de telecomunicaciones en Perú.'
    },
    {
      emoji: '🤝',
      title: 'Atención Personalizada',
      description: 'Cada cliente es único. Diseñamos soluciones a tu medida.'
    },
    {
      emoji: '✅',
      title: 'Calidad Garantizada',
      description: 'Trabajamos solo con las mejores marcas del mercado.'
    }
  ];

  contactCards = [
    {
      emoji: '📍',
      title: 'Visítanos',
      value: 'San Miguel, Lima',
      link: 'https://maps.google.com'
    },
    {
      emoji: '📧',
      title: 'Escríbenos',
      value: 'asv@asvtelefonica.com',
      link: 'mailto:asv@asvtelefonica.com'
    },
    {
      emoji: '📞',
      title: 'Llámanos',
      value: '(01) 244-2656',
      link: 'tel:012442656'
    },
    {
      emoji: '💬',
      title: 'WhatsApp',
      value: '983 453 408',
      link: 'https://wa.me/51983453408'
    }
  ];

  switchDesign(design: number) {
    this.router.navigate(['/' + design]);
  }
}
