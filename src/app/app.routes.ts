import { Routes } from '@angular/router';
import { FaceSnapList } from './face-snap-list/face-snap-list';
import { LandingPage } from './landing-page/landing-page';
import { SingleFaceSnape } from './single-face-snape/single-face-snape';

export const routes: Routes = [
    { path: 'facesnaps/:id', component: SingleFaceSnape},
    {path: 'facesnaps', component: FaceSnapList},
    {path: '', component: LandingPage}
];
