import { Component,OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Categoria } from '../../categorias/categoria';
import { CategoriaService } from '../../categorias/categoria.service';
import { LugarService } from '../lugar.service';
import { Lugar } from '../lugar';
@Component({
  selector: 'app-lugar',
  standalone: false,
  templateUrl: './lugar.component.html',
  styleUrl: './lugar.component.scss'
})
export class LugarComponent implements OnInit {

  camposForm?: FormGroup;
  categorias: Categoria[] = [];

  constructor(private categoriaService: CategoriaService,private lugarService: LugarService ) {
    this.camposForm = new FormGroup({
      nome: new FormControl('',Validators.required),
      categoria: new FormControl('',Validators.required),
      localizacao: new FormControl('',Validators.required),
      urlFoto: new FormControl('',Validators.required),
      avaliacao: new FormControl('',Validators.required),
    });
  }

  ngOnInit(): void {
    this.categoriaService.listar().subscribe({
      next: (categorias: Categoria[]) => {
        this.categorias = categorias;
      }
    });
  }

  salvar() {

    this.camposForm?.markAllAsTouched();

    if (this.camposForm?.valid) {
      const lugar = this.camposForm.value;
      this.lugarService.salvar(lugar).subscribe({
        next: (lugar: Lugar) => {
          console.log('Lugar salvo com sucesso:', lugar);
          this.camposForm?.reset();
        },
        error: (error) => {
          console.error('Erro ao salvar o lugar:', error);
        }
      });
    }
  }

  obterTodos() {
    this.lugarService.obterTodos().subscribe({
      next: (lugares: Lugar[]) => {
        console.log('Lugares obtidos com sucesso:', lugares);
      },
      error: (error) => {
        console.error('Erro ao obter os lugares:', error);
      }
    });
  }

  isCampoInvalido(campo: string): boolean {
    const formControl = this.camposForm?.get(campo);
    return !!(formControl && formControl.invalid && (formControl.dirty || formControl.touched));
  }

}
