import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeaderComponent } from './components/page-header/page-header.component';
import { MaterialModule } from '../material/material.module';
import { PageFooterComponent } from './components/page-footer/page-footer.component';



@NgModule({
  declarations: [ ],
  imports: [
    CommonModule,PageHeaderComponent,PageFooterComponent
  ],
  exports:[CommonModule,
    MaterialModule,
    PageHeaderComponent,
    PageFooterComponent
  ]
})
export class SharedModule { }
