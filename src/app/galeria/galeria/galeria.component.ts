import { Component , OnInit} from '@angular/core';
import { Lugar } from '../../lugares/lugar';
import { Categoria } from '../../categorias/categoria';
import { CategoriaService } from '../../categorias/categoria.service';
import { LugarService } from '../../lugares/lugar.service';

@Component({
  selector: 'app-galeria',
  standalone: false,
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.scss'
})
export class GaleriaComponent implements OnInit {

  lugares: Lugar[] = [];
  categoriasFiltro: Categoria[] = [];
  nomeFiltro: string = '';
  categoriaFiltro: string = '';

  constructor(private categoriaService: CategoriaService,
              private lugaresService: LugarService) { }


  ngOnInit(): void {
    this.categoriaService.listar().subscribe(categorias => {
      this.categoriasFiltro = categorias;
    });

    this.lugaresService.obterTodos().subscribe(lugares => {
      this.lugares = lugares;
    });
  }

  getTotalEstrelas(lugar: Lugar): string {
    return "&#9733;".repeat(lugar.avaliacao || 0) + "&#9734;".repeat(5 - (lugar.avaliacao || 0));
  }

  filtrar(){
    console.log('Filtrando por:', this.nomeFiltro, this.categoriaFiltro);
    this.lugaresService.filtrar(this.nomeFiltro, this.categoriaFiltro).subscribe(lugares => {
      this.lugares = lugares;
    } );
  }
}
