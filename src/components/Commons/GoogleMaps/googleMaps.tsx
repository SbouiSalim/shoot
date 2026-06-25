import { FC, useCallback, useEffect, useRef, useState } from 'react';

import { useFormContext, useWatch } from 'react-hook-form';

import { Box, Typography } from '@mui/material';

import {
    Autocomplete,
    GoogleMap,
    InfoWindow,
    Marker,
    StandaloneSearchBox,
    useJsApiLoader,
} from '@react-google-maps/api';

import { GoogleMapsProps } from './googleMaps.types';

const containerStyle = {
    height: '250px',
};
const GOOGLE_MAPS_API = 'AIzaSyB4IFAZ7GPu5HTzP5Rhi4jsx6JUqRvFj98';
let map: google.maps.Map;
const darkModeStyle = [
    { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
    {
        featureType: 'administrative.locality',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#d59563' }],
    },
    {
        featureType: 'poi',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#d59563' }],
    },
    {
        featureType: 'poi.park',
        elementType: 'geometry',
        stylers: [{ color: '#263c3f' }],
    },
    {
        featureType: 'poi.park',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#6b9a76' }],
    },
    {
        featureType: 'road',
        elementType: 'geometry',
        stylers: [{ color: '#38414e' }],
    },
    {
        featureType: 'road',
        elementType: 'geometry.stroke',
        stylers: [{ color: '#212a37' }],
    },
    {
        featureType: 'road',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#9ca5b3' }],
    },
    {
        featureType: 'road.highway',
        elementType: 'geometry',
        stylers: [{ color: '#746855' }],
    },
    {
        featureType: 'road.highway',
        elementType: 'geometry.stroke',
        stylers: [{ color: '#1f2835' }],
    },
    {
        featureType: 'road.highway',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#f3d19c' }],
    },
    {
        featureType: 'transit',
        elementType: 'geometry',
        stylers: [{ color: '#2f3948' }],
    },
    {
        featureType: 'transit.station',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#d59563' }],
    },
    {
        featureType: 'water',
        elementType: 'geometry',
        stylers: [{ color: '#17263c' }],
    },
    {
        featureType: 'water',
        elementType: 'labels.text.fill',
        stylers: [{ color: '#515c6d' }],
    },
    {
        featureType: 'water',
        elementType: 'labels.text.stroke',
        stylers: [{ color: '#17263c' }],
    },
];

const GoogleMaps: FC<GoogleMapsProps> = (props) => {
    const {
        nameLng,
        nameLat,
        nameAddress,
        height = '250px',
        places,
        readOnly,
    } = props;
    const searchBoxRef = useRef<StandaloneSearchBox>(null);
    const [activeMarker, setActiveMarker] = useState<number | null>();
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: GOOGLE_MAPS_API,
        libraries: ['places', 'geometry'],
    });

    const { control, setValue } = useFormContext();
    const lng = Number(useWatch({ control, name: nameLng }));
    const lat = Number(useWatch({ control, name: nameLat }));
    const address = nameAddress && useWatch({ control, name: nameAddress });

    const onLoad = useCallback(
        function callback(googleMap: google.maps.Map) {
            map = googleMap;
            map.panTo({ lat: lat ? lat : 48.8514, lng: lng ? lng : 2.35133 });
            map.setOptions({ styles: darkModeStyle });
        },
        [lat, lng],
    );

    useEffect(() => {
        if (map) {
            map.panTo({
                lat: places?.[0]?.latitude ? +places?.[0]?.latitude : 48.8514,
                lng: places?.[0]?.longitude ? +places?.[0]?.longitude : 2.35133,
            });
        }
    }, [places, places?.length]);

    useEffect(() => {
        if (map && lat && lng) {
            map.panTo({ lat, lng });
            reverseGeocode(lat, lng); // Call reverse geocoding
        }
    }, [lng, lat]);

    const reverseGeocode = async (lat: number, lng: number) => {
        if (!window.google || !map) return;

        const geocoder = new google.maps.Geocoder();
        geocoder.geocode({ location: { lat, lng } }, (results, status) => {
            if (nameAddress && status === 'OK' && results && results[0]) {
                setValue(nameAddress, results[0].formatted_address);
            } else {
                nameAddress && setValue(nameAddress, 'Address not found');
            }
        });
    };

    const onClickSetMarker = (e: google.maps.MapMouseEvent) => {
        const lat = e?.latLng?.toJSON()?.lat;
        const lng = e?.latLng?.toJSON()?.lng;
        if (lat && lng) {
            setValue(nameLng, lng);
            setValue(nameLat, lat);
            reverseGeocode(lat, lng); // Call reverse geocoding
        }
    };

    const onUnmount = useCallback(function callback(
        googleMap: google.maps.Map,
    ) {
        googleMap.unbindAll();
    }, []);

    const onPlacesChanged = async () => {
        const data = searchBoxRef.current?.state.searchBox?.getPlaces() || [];
        const { geometry } = data[0];
        const lat = geometry?.location?.lat();
        const lng = geometry?.location?.lng();
        if (!lat || !lng) return;
        setValue(nameLng, lng);
        setValue(nameLat, lat);
        reverseGeocode(lat, lng); // Call reverse geocoding
    };

    return (
        <Box display="flex" flexDirection="column" width="100%">
            <Box flex={1} display="flex" flexDirection="column">
                {isLoaded && (
                    <GoogleMap
                        mapContainerStyle={{ ...containerStyle, height }}
                        zoom={12}
                        onLoad={onLoad}
                        onUnmount={onUnmount}
                        onClick={readOnly ? () => {} : onClickSetMarker}
                    >
                        <StandaloneSearchBox
                            onPlacesChanged={onPlacesChanged}
                            ref={searchBoxRef}
                        >
                            <Autocomplete>
                                <input
                                    onKeyDown={(e) => {
                                        e.key === 'Enter' && e.preventDefault();
                                    }}
                                    id="search"
                                    type="text"
                                    placeholder="Search..."
                                    style={{
                                        border: `0px solid transparent`,
                                        width: `240px`,
                                        height: `32px`,
                                        padding: `0 12px`,
                                        borderBottomLeftRadius: `3px`,
                                        borderBottomRightRadius: `3px`,
                                        fontSize: `14px`,
                                        outline: `none`,
                                        textOverflow: `ellipses`,
                                        position: 'absolute',
                                        left: '50%',
                                        marginInlineStart: '-120px',
                                    }}
                                />
                            </Autocomplete>
                        </StandaloneSearchBox>
                        {lat && lng && (
                            <Marker
                                position={{
                                    lat,
                                    lng,
                                }}
                            />
                        )}
                        {places?.map((place, i) => (
                            <Marker
                                onMouseOver={() => setActiveMarker(i)}
                                key={i}
                                position={{
                                    lat: Number(place?.latitude) ?? 48.85,
                                    lng: Number(place?.longitude) ?? 2.35,
                                }}
                            >
                                {activeMarker === i && (
                                    <InfoWindow>
                                        <div style={{ color: 'red' }}>
                                            {place.name}
                                        </div>
                                    </InfoWindow>
                                )}
                            </Marker>
                        ))}
                    </GoogleMap>
                )}
                {address && (
                    <Box
                        display="flex"
                        flexDirection="column"
                        justifyContent="end"
                        gap={1}
                        margin="8px 0 12px"
                        color="#828282"
                    >
                        <Typography
                            color="#828282"
                            variant="body2"
                            fontWeight={400}
                        >
                            Lat: {lat}
                        </Typography>
                        <Typography
                            color="#828282"
                            variant="body2"
                            fontWeight={400}
                        >
                            Lng: {lng}
                        </Typography>
                    </Box>
                )}
            </Box>
        </Box>
    );
};

export { GoogleMaps };
