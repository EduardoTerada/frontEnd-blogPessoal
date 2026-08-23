import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { environment } from 'src/environments/environment.prod';
import { Tema } from '../model/Tema';
import { TemaService } from '../service/tema.service';

@Component({
  selector: 'app-tema',
  templateUrl: './tema.component.html',
  styleUrls: ['./tema.component.css']
})
export class TemaComponent implements OnInit {

  tema: Tema = new Tema();
  listaTemas: Tema[];

  constructor(
    private router: Router,
    private temaService: TemaService
  ) { }

  ngOnInit() {
    window.scroll(0, 0);

    if (environment.Token == '' || environment.Token == null) {
      alert('Sua sessão expirou, faça o login novamente.');
      this.router.navigate(['/entrar']);
      return;
    }

    this.findAllTema();
  }

  findAllTema() {
    this.temaService.getAllTema().subscribe((resp: Tema[]) => {
      this.listaTemas = resp;
    });
  }

  cadastrar() {
    if (this.tema.descricao == null || this.tema.descricao.trim() == '') {
      alert('Preencha a descrição do tema!');
      return;
    }

    this.temaService.postTema(this.tema).subscribe((resp: Tema) => {
      this.tema = resp;
      alert('Tema cadastrado com sucesso!');
      this.findAllTema();
      this.tema = new Tema();
    });
  }
}