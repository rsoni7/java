import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .then(() => {
    console.log('🌱 GreenBank Shopping App started with Eco-Friendly Chatbot integration');
    console.log('💬 Chatbot server should be running on http://localhost:3000');
  })
  .catch(err => console.error(err));
