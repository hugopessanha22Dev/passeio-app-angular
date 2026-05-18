import { Router } from '@angular/router';
import { Component } from '@angular/core';
import { Profile } from './profile.model';
import { AuthgoogleService } from '../authgoogle.service';

@Component({
  selector: 'app-landingpage',
  standalone: false,
  templateUrl: './landingpage.component.html',
  styleUrl: './landingpage.component.scss'
})
export class LandingpageComponent {

  profile:Profile | undefined;

  constructor(
    private router: Router,
    public authGoogleService: AuthgoogleService
  ) {}

  navegar(){
    this.router.navigate(['/paginas/galeria']);
  }

  logarComGoogle(){
    this.authGoogleService.login();
  }

}
