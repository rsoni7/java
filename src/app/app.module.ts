import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { NgChartsModule } from 'ng2-charts';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Component imports
import { StoreListComponent } from './components/store-list/store-list.component';
import { StoreDetailComponent } from './components/store-detail/store-detail.component';
import { TransactionHistoryComponent } from './components/transaction-history/transaction-history.component';
import { HeaderComponent } from './components/header/header.component';
import { EnvironmentalFactsComponent } from './components/environmental-facts/environmental-facts.component';
import { EnvironmentalDataComponent } from './components/environmental-data/environmental-data.component';
import { TransactionDetailComponent } from './components/transaction-detail/transaction-detail.component';

import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component';
import { DashboardComponent } from './dashboard.component';
import { CarbonDashboardComponent } from './carbon-dashboard.component';
import { HomeComponent } from './home.component';
import { CartSummaryComponent } from './components/cart-summary/cart-summary.component';
import { NotificationComponent } from './components/notification/notification.component';
import { ConfirmationDialogComponent } from './components/confirmation-dialog/confirmation-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent,
    CarbonDashboardComponent,
    HomeComponent,
    CartSummaryComponent,
    StoreListComponent,
    StoreDetailComponent,
    TransactionHistoryComponent,
    HeaderComponent,
    EnvironmentalFactsComponent,
    EnvironmentalDataComponent,
    TransactionDetailComponent,
    ChatbotComponent,
    NotificationComponent,
    ConfirmationDialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    NgChartsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
