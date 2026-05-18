import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LugaresRoutingModule } from './lugares-routing.module';
import { LugarComponent } from './lugar/lugar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LugarService } from './lugar.service';


@NgModule({
  declarations: [
    LugarComponent
  ],
  imports: [
    CommonModule,
    LugaresRoutingModule,
    FormsModule,
    ReactiveFormsModule
],
providers: [LugarService]
})
export class LugaresModule { }
