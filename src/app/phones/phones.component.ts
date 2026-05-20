import {Component, OnInit} from '@angular/core';
import {PhoneService} from '../services/phone.service';
import {PonesTypes} from '../types/pones.types';

@Component({
  selector: 'phones',
  imports: [],
  templateUrl: './phones.component.html',
  styleUrl: './phones.component.css',
  standalone: true
})
export class PhonesComponent implements OnInit {

  phonesList: PonesTypes[] = [];

  constructor(private phoneService: PhoneService) {
  }

  ngOnInit() {
    console.log('test')
    console.log('this.phonesService.getData()', this.phoneService.getData())
      this.phoneService.getData()
        .subscribe(data => {
          this.phonesList = data
        })
  }
}
