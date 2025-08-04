import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-environmental-facts',
  templateUrl: './environmental-facts.component.html',
  styleUrls: ['./environmental-facts.component.scss']
})
export class EnvironmentalFactsComponent implements OnInit {

  constructor(private router: Router) { }

  ngOnInit(): void {
  }

  goToStores(): void {
    this.router.navigate(['/']);
  }
} 