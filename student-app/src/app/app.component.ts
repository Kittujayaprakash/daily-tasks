
import { Component } from '@angular/core';

import { HeaderComponent } from './header/header.component';
import { Homecomponent } from './home/home.component';
import { Footercomponent } from './footer/footer.component';

@Component({
  selector: 'app-root',

  imports: [
    HeaderComponent,
    Homecomponent,
    Footercomponent
  ],

  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {

  title = 'student-app';

}
