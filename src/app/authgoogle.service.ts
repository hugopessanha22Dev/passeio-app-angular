import { inject, Injectable,signal } from '@angular/core';
import { OAuthService,AuthConfig } from 'angular-oauth2-oidc';
import { authConfig } from './auth.config';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthgoogleService {

  private oauthService : OAuthService = inject(OAuthService);
  private router : Router = inject(Router);
  profile = signal<any>(null);

  constructor() {
    this.initConfiguration();
  }

  initConfiguration(){
    console.log(authConfig)
    this.oauthService.configure(authConfig);
    this.oauthService.setupAutomaticSilentRefresh();

    this.oauthService.loadDiscoveryDocumentAndTryLogin()
      .then(() => {
        console.log('Documento de descoberta carregado com sucesso'); // Verifique isso no console
        if (this.oauthService.hasValidAccessToken()) {
          this.profile.set(this.oauthService.getIdentityClaims());
        }
      })
      .catch(err => {
        console.error('Erro ao carregar documento de descoberta do Google', err);
      });
  }

  login(){
    console.log("Issuer atual:", this.oauthService.issuer);

  // Força o carregamento antes de tentar o redirecionamento
    this.oauthService.loadDiscoveryDocumentAndTryLogin().then(() => {
      this.oauthService.initImplicitFlow();
    }).catch(err => {
      console.error("Erro ao validar descoberta antes do login:", err);
    });
  }

  logout(){
    this.oauthService.logOut(); // O logOut já costuma limpar o storage e redirecionar se configurado
    this.profile.set(null);
    this.router.navigate(['/']);
  }

  getLoggedInProfile() {
    return this.profile();
  }
}
