import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { GoogleMapsModule, MapInfoWindow } from '@angular/google-maps';


export interface MapLocation {
  lat: number
  lng: number
  address?: string
}

@Component({
  selector: 'app-google-map',
  standalone: true,
  imports: [CommonModule, GoogleMapsModule],
  templateUrl: './google-map.component.html',
  styleUrl: './google-map.component.scss'
})
export class GoogleMapComponent implements AfterViewInit, OnInit {
  @ViewChild("map") map!: any
  @ViewChild(MapInfoWindow) infoWindow!: MapInfoWindow

  @Input() center: google.maps.LatLngLiteral = { lat: -23.5505, lng: -46.6333 } // São Paulo
  @Input() zoom = 12
  @Input() height = "400px"

  @Output() locationSelected = new EventEmitter<MapLocation>()
  @Output() mapReady = new EventEmitter<google.maps.Map>()

  public markers: any[] = []
  public selectedMarker: any = null

  public mapOptions!: google.maps.MapOptions

  ngOnInit(): void {
    this.mapOptions = {
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      zoomControl: true,
      scrollwheel: true,
      disableDoubleClickZoom: false,
      maxZoom: 20,
      minZoom: 8,
      styles: [
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "on" }],
        },
      ],
    }
    // Adicionar alguns marcadores de exemplo
    this.addSampleMarkers()
  }

  ngAfterViewInit() {
    // a lógica foi movida para o ngOnInit
  }

  private addSampleMarkers() {
    this.markers = [
      {
        position: { lat: -23.5505, lng: -46.6333 },
        options: {
          icon: {
            url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
            scaledSize: new google.maps.Size(32, 32),
          },
        },
        title: "Centro de São Paulo",
        address: "São Paulo, SP",
      },
      {
        position: { lat: -23.5629, lng: -46.6544 },
        options: {
          icon: {
            url: "https://maps.google.com/mapfiles/ms/icons/blue-dot.png",
            scaledSize: new google.maps.Size(32, 32),
          },
        },
        title: "Vila Madalena",
        address: "Vila Madalena, São Paulo, SP",
      },
    ]
  }

  onMapClick(event: google.maps.MapMouseEvent) {
    if (event.latLng) {
      const location: MapLocation = {
        lat: event.latLng.lat(),
        lng: event.latLng.lng(),
      }

      this.locationSelected.emit(location)

      // Adicionar marcador no local clicado
      this.markers.push({
        position: location,
        options: {
          icon: {
            url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png",
            scaledSize: new google.maps.Size(32, 32),
          },
        },
        title: "Nova localização",
        address: `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`,
      })
    }
  }

  onMarkerClick(marker: any) {
    this.selectedMarker = marker
    this.infoWindow.open()
  }

  clearMarkers() {
    this.markers = []
  }

  addMarker(location: MapLocation, title?: string) {
    this.markers.push({
      position: { lat: location.lat, lng: location.lng },
      options: {
        icon: {
          url: "https://maps.google.com/mapfiles/ms/icons/red-dot.png",
          scaledSize: new google.maps.Size(32, 32),
        },
      },
      title: title || "Marcador",
      address: location.address || `${location.lat.toFixed(6)}, ${location.lng.toFixed(6)}`,
    })
  }
}
