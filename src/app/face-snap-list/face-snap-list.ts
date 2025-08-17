import { Component, OnInit } from '@angular/core';
import { FaceSnape_class } from '../models/FaceSnape_class';
import { FaceSnape } from '../face-snape/face-snape';
import { FaceSnapeService } from '../services/face-snaps.service';

@Component({
  selector: 'app-face-snap-list',
  imports: [FaceSnape],
  templateUrl: './face-snap-list.html',
  styleUrl: './face-snap-list.scss'
})
export class FaceSnapList implements OnInit{
  faceSnaps!: FaceSnape_class[];

  constructor(private faceSnapsservice: FaceSnapeService){

  }

  ngOnInit(): void {

    this.faceSnaps = this.faceSnapsservice.getFaceSnaps()
    
    
  }
}
