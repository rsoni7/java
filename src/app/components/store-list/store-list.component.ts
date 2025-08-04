import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Store } from '../../models/store.model';
import { StoreDataService } from '../../services/store-data.service';

@Component({
  selector: 'app-store-list',
  templateUrl: './store-list.component.html',
  styleUrls: ['./store-list.component.scss']
})
export class StoreListComponent implements OnInit {
  stores: Store[] = [];

  constructor(
    private storeDataService: StoreDataService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.stores = this.storeDataService.getAllStores();
  }

  onStoreSelect(store: Store): void {
    this.router.navigate(['/store', store.id]);
  }
} 