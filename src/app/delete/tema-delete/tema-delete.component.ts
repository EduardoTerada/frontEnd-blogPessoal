import { Component, OnInit } from '@angular/core';
import { Tema } from 'src/app/model/Tema';
import { environment } from 'src/environments/environment.prod';
import { Router, ActivatedRoute } from '@angular/router';
import { TemaService } from 'src/app/service/tema.service';
import { AlertasService } from 'src/app/service/alertas.service';

@Component({
  selector: 'app-tema-delete',
  templateUrl: './tema-delete.component.html',
  styleUrls: ['./tema-delete.component.css']
})
export class TemaDeleteComponent implements OnInit {

  tema: Tema = new Tema();
  idTema:number;

  constructor(
    private temaService: TemaService,
    private router: Router,
    private route: ActivatedRoute,
    private alerta: AlertasService

  ) { }

  ngOnInit() {
    if(environment.Token ==''){
      this.router.navigate(['/entrar']);
    }
    this.idTema=this.route.snapshot.params['id']
    this.findbyIdTema(this.idTema)
  }
  findbyIdTema(id:number){
    this.temaService.getByIdTema(id).subscribe((resp:Tema)=>{
      this.tema=resp
    })
  }
  
  apagar(){
    this.temaService.deleteTema(this.idTema).subscribe(()=>{
      this.alerta.showAlertSuccess('Tema apagado com sucesso!')
      this.router.navigate(['/tema'])
    })
  }
}
