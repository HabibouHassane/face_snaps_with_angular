import { Component, OnInit, Input } from '@angular/core';
import { FaceSnape_class } from '../models/FaceSnape_class';
import { DatePipe, DecimalPipe, LowerCasePipe, NgClass, NgStyle, TitleCasePipe, UpperCasePipe } from '@angular/common';
import { FaceSnapeService } from '../services/face-snaps.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-face-snape',
  imports: [
    
    TitleCasePipe,
   
  ],
  templateUrl: './face-snape.html',
  styleUrl: './face-snape.scss'
})
export class FaceSnape {

  @Input() faceSnap!: FaceSnape_class;

  constructor(private router: Router){}

  onViewFaceSnap() {
    this.router.navigateByUrl(`facesnaps/${this.faceSnap.id}`)

}
}
