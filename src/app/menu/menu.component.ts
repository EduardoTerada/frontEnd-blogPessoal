import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment.prod';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  // Variáveis puxando direto do environment
  nome = environment.nome;
  foto = environment.foto;
  id = environment.id;

  constructor(
    private router: Router // Injeção corrigida aqui dentro corretamente
  ) { }

  ngOnInit() {
    window.scroll(0, 0);
  }

  sair() {
    // É uma boa prática limpar o environment ANTES de navegar para a tela de login
    environment.Token = '';
    environment.nome = '';
    environment.foto = '';
    environment.id = 0;

    this.router.navigate(['/entrar']);
  }

}