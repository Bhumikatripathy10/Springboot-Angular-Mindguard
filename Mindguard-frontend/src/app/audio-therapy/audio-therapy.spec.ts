import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AudioTherapy } from './audio-therapy';

describe('AudioTherapy', () => {
  let component: AudioTherapy;
  let fixture: ComponentFixture<AudioTherapy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AudioTherapy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AudioTherapy);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
