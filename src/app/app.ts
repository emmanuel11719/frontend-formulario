import { Component, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: 'app.html',
  styleUrls: ['app.css'],
  encapsulation: ViewEncapsulation.None,
})
export class App {
  title: string = 'Aplicacion Producto';
  nombre: string = 'Emmnuel Botero Guzman';

  addProduct(name: string, description: string, imageUrl: string, price: string) {
    if (!name) return;
    const img =
      imageUrl && imageUrl.trim()
        ? imageUrl.trim()
        : 'https://via.placeholder.com/100x100?text=Img';
    const pr = price && price.trim() ? price.trim() : '0';

    const html = `
      <div class="tarjeta">
        <div class="contenedor-imagen">
          <img src="${img}" alt="${this.escapeHtml(name)}">
        </div>
        <div class="contenedor-texto">
          <h3 class="centrar-texto">${this.escapeHtml(name)}</h3>
          <p>${this.escapeHtml(description || '')}</p>
          <p class="centrar-texto">Ver más</p>
          <p class="centrar-texto negrilla">$${this.escapeHtml(pr)}</p>
        </div>
        <div class="space-bottoms">
          <button class="color-editar">Editar</button>
          <button class="color-eliminar">Eliminar</button>
        </div>
      </div>
    `;

    const container = document.getElementById('extras');
    if (container) container.insertAdjacentHTML('beforeend', html);
  }

  escapeHtml(s: string) {
    return (s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}