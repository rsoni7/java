import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StoreListComponent } from './components/store-list/store-list.component';
import { StoreDetailComponent } from './components/store-detail/store-detail.component';
import { TransactionHistoryComponent } from './components/transaction-history/transaction-history.component';
import { EnvironmentalFactsComponent } from './components/environmental-facts/environmental-facts.component';
import { EnvironmentalDataComponent } from './components/environmental-data/environmental-data.component';
import { TransactionDetailComponent } from './components/transaction-detail/transaction-detail.component';

import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { DashboardComponent } from './dashboard.component';
import { CarbonDashboardComponent } from './carbon-dashboard.component';
import { HomeComponent } from './home.component';
import { AuthGuard } from './auth.guard';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'stores', component: StoreListComponent, canActivate: [AuthGuard] },
  { path: 'store/:id', component: StoreDetailComponent, canActivate: [AuthGuard] },
  { path: 'transactions', component: TransactionHistoryComponent, canActivate: [AuthGuard] },
  { path: 'transaction/:id', component: TransactionDetailComponent, canActivate: [AuthGuard] },
  { path: 'environmental-facts', component: EnvironmentalFactsComponent, canActivate: [AuthGuard] },
  { path: 'environmental-data', component: EnvironmentalDataComponent, canActivate: [AuthGuard] },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'carbon-dashboard', component: CarbonDashboardComponent, canActivate: [AuthGuard] },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
