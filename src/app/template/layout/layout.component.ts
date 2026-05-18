import { ActivatedRoute, Router } from '@angular/router';
import { LayoutProps } from './layoutprops';
import { Component } from '@angular/core';
import { OnInit } from '@angular/core';
import { filter, map } from 'rxjs';
import { AuthgoogleService } from '../../authgoogle.service';
@Component({
  selector: 'app-layout',
  standalone: false,
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  props:LayoutProps = {
    title: '',
    breadcrumb: ''
  };

  constructor(
    private router:Router,
    private activatedRouter:ActivatedRoute,
    private loginService: AuthgoogleService
  ) {}

  ngOnInit(): void {
     this.props = this.obterPropriedadesDaRota() || { title: '', breadcrumb: '' };

     this.router.events
     .pipe(filter( () => this.activatedRouter.firstChild !== null),
     map( () => this.obterPropriedadesDaRota() )

    ).subscribe( (props : LayoutProps | null ) => {
      if(props) {
        this.props = props;
      }
    });


  }

  obterPropriedadesDaRota() {
    let routeData = this.activatedRouter.firstChild;

    while(routeData?.firstChild) {
      routeData = routeData.firstChild;
    }

    return routeData?.snapshot.data as LayoutProps;
  }

  logout() {
    this.loginService.logout();
  }

}
