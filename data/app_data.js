window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026122600",
  "created_utc": "2026-12-26 14:35 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026122600/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026122600_with_2yr5yrARI.nc",
  "dimensions": {
    "record": 31,
    "lat": 117,
    "lon": 253
  },
  "products": [
    {
      "id": "expected_precip",
      "label": "Expected precipitation",
      "units": "mm per 12h",
      "kind": "amount",
      "source_variable": "expected_precip"
    },
    {
      "id": "prob_gt_0p5inch_percent",
      "label": "Probability > 0.5 inch",
      "units": "%",
      "kind": "probability",
      "source_variable": "prob_gt_0p5inch_percent"
    },
    {
      "id": "prob_gt_1inch_percent",
      "label": "Probability > 1 inch",
      "units": "%",
      "kind": "probability",
      "source_variable": "prob_gt_1inch_percent"
    },
    {
      "id": "prob_gt_2inch_percent",
      "label": "Probability > 2 inch",
      "units": "%",
      "kind": "probability",
      "source_variable": "prob_gt_2inch_percent"
    },
    {
      "id": "prob_gt_2yr12h_ari_percent",
      "label": "Probability > 2-year 12-h ARI",
      "units": "%",
      "kind": "probability",
      "source_variable": "prob_gt_2yr12h_ari_percent"
    },
    {
      "id": "prob_gt_5yr12h_ari_percent",
      "label": "Probability > 5-year 12-h ARI",
      "units": "%",
      "kind": "probability",
      "source_variable": "prob_gt_5yr12h_ari_percent"
    }
  ],
  "lead_hours": [
    12,
    18,
    24,
    30,
    36,
    42,
    48,
    54,
    60,
    66,
    72,
    78,
    84,
    90,
    96,
    102,
    108,
    114,
    120,
    126,
    132,
    138,
    144,
    150,
    156,
    162,
    168,
    174,
    180,
    186,
    192
  ],
  "cities": [
    {
      "id": "atlanta",
      "market": "Atlanta",
      "display_name": "Atlanta",
      "stadium_area": "Mercedes-Benz Stadium area",
      "state": "GA",
      "lat": 33.7554,
      "lon": -84.4008,
      "state_view": {
        "label": "Georgia",
        "bounds": [
          [
            30.3,
            -85.7
          ],
          [
            35.1,
            -80.7
          ]
        ]
      },
      "timeseries_json": "data/cities/atlanta/timeseries_12h.json",
      "timeseries_csv": "data/cities/atlanta/timeseries_12h.csv",
      "summary_json": "data/cities/atlanta/summary.json"
    },
    {
      "id": "boston_foxborough",
      "market": "Boston / Foxborough",
      "display_name": "Boston / Foxborough",
      "stadium_area": "Gillette Stadium area",
      "state": "MA",
      "lat": 42.0909,
      "lon": -71.2643,
      "state_view": {
        "label": "Massachusetts",
        "bounds": [
          [
            41.2,
            -73.6
          ],
          [
            42.95,
            -69.8
          ]
        ]
      },
      "timeseries_json": "data/cities/boston_foxborough/timeseries_12h.json",
      "timeseries_csv": "data/cities/boston_foxborough/timeseries_12h.csv",
      "summary_json": "data/cities/boston_foxborough/summary.json"
    },
    {
      "id": "dallas_arlington",
      "market": "Dallas / Arlington",
      "display_name": "Dallas / Arlington",
      "stadium_area": "AT&T Stadium area",
      "state": "TX",
      "lat": 32.7473,
      "lon": -97.0945,
      "state_view": {
        "label": "Texas",
        "bounds": [
          [
            25.8,
            -106.7
          ],
          [
            36.6,
            -93.5
          ]
        ]
      },
      "timeseries_json": "data/cities/dallas_arlington/timeseries_12h.json",
      "timeseries_csv": "data/cities/dallas_arlington/timeseries_12h.csv",
      "summary_json": "data/cities/dallas_arlington/summary.json"
    },
    {
      "id": "houston",
      "market": "Houston",
      "display_name": "Houston",
      "stadium_area": "NRG Stadium area",
      "state": "TX",
      "lat": 29.6847,
      "lon": -95.4107,
      "state_view": {
        "label": "Texas",
        "bounds": [
          [
            25.8,
            -106.7
          ],
          [
            36.6,
            -93.5
          ]
        ]
      },
      "timeseries_json": "data/cities/houston/timeseries_12h.json",
      "timeseries_csv": "data/cities/houston/timeseries_12h.csv",
      "summary_json": "data/cities/houston/summary.json"
    },
    {
      "id": "kansas_city",
      "market": "Kansas City",
      "display_name": "Kansas City",
      "stadium_area": "Arrowhead Stadium area",
      "state": "MO",
      "lat": 39.049,
      "lon": -94.4839,
      "state_view": {
        "label": "Missouri",
        "bounds": [
          [
            35.9,
            -95.8
          ],
          [
            40.7,
            -89.0
          ]
        ]
      },
      "timeseries_json": "data/cities/kansas_city/timeseries_12h.json",
      "timeseries_csv": "data/cities/kansas_city/timeseries_12h.csv",
      "summary_json": "data/cities/kansas_city/summary.json"
    },
    {
      "id": "los_angeles_inglewood",
      "market": "Los Angeles / Inglewood",
      "display_name": "Los Angeles / Inglewood",
      "stadium_area": "SoFi Stadium area",
      "state": "CA",
      "lat": 33.9535,
      "lon": -118.3392,
      "state_view": {
        "label": "California",
        "bounds": [
          [
            32.3,
            -124.6
          ],
          [
            42.1,
            -114.0
          ]
        ]
      },
      "timeseries_json": "data/cities/los_angeles_inglewood/timeseries_12h.json",
      "timeseries_csv": "data/cities/los_angeles_inglewood/timeseries_12h.csv",
      "summary_json": "data/cities/los_angeles_inglewood/summary.json"
    },
    {
      "id": "miami_gardens",
      "market": "Miami / Miami Gardens",
      "display_name": "Miami / Miami Gardens",
      "stadium_area": "Hard Rock Stadium area",
      "state": "FL",
      "lat": 25.958,
      "lon": -80.2389,
      "state_view": {
        "label": "Florida",
        "bounds": [
          [
            24.4,
            -87.8
          ],
          [
            31.1,
            -79.8
          ]
        ]
      },
      "timeseries_json": "data/cities/miami_gardens/timeseries_12h.json",
      "timeseries_csv": "data/cities/miami_gardens/timeseries_12h.csv",
      "summary_json": "data/cities/miami_gardens/summary.json"
    },
    {
      "id": "new_york_new_jersey",
      "market": "New York / New Jersey",
      "display_name": "New York / New Jersey",
      "stadium_area": "MetLife Stadium area",
      "state": "NJ",
      "lat": 40.8135,
      "lon": -74.0745,
      "state_view": {
        "label": "New Jersey",
        "bounds": [
          [
            38.9,
            -75.6
          ],
          [
            41.4,
            -73.8
          ]
        ]
      },
      "timeseries_json": "data/cities/new_york_new_jersey/timeseries_12h.json",
      "timeseries_csv": "data/cities/new_york_new_jersey/timeseries_12h.csv",
      "summary_json": "data/cities/new_york_new_jersey/summary.json"
    },
    {
      "id": "philadelphia",
      "market": "Philadelphia",
      "display_name": "Philadelphia",
      "stadium_area": "Lincoln Financial Field area",
      "state": "PA",
      "lat": 39.9008,
      "lon": -75.1675,
      "state_view": {
        "label": "Pennsylvania",
        "bounds": [
          [
            39.6,
            -80.6
          ],
          [
            42.3,
            -74.6
          ]
        ]
      },
      "timeseries_json": "data/cities/philadelphia/timeseries_12h.json",
      "timeseries_csv": "data/cities/philadelphia/timeseries_12h.csv",
      "summary_json": "data/cities/philadelphia/summary.json"
    },
    {
      "id": "san_francisco_santa_clara",
      "market": "San Francisco Bay Area / Santa Clara",
      "display_name": "San Francisco Bay Area / Santa Clara",
      "stadium_area": "Levi's Stadium area",
      "state": "CA",
      "lat": 37.403,
      "lon": -121.97,
      "state_view": {
        "label": "California",
        "bounds": [
          [
            32.3,
            -124.6
          ],
          [
            42.1,
            -114.0
          ]
        ]
      },
      "timeseries_json": "data/cities/san_francisco_santa_clara/timeseries_12h.json",
      "timeseries_csv": "data/cities/san_francisco_santa_clara/timeseries_12h.csv",
      "summary_json": "data/cities/san_francisco_santa_clara/summary.json"
    },
    {
      "id": "seattle",
      "market": "Seattle",
      "display_name": "Seattle",
      "stadium_area": "Lumen Field area",
      "state": "WA",
      "lat": 47.5952,
      "lon": -122.3316,
      "state_view": {
        "label": "Washington",
        "bounds": [
          [
            45.5,
            -124.9
          ],
          [
            49.1,
            -116.8
          ]
        ]
      },
      "timeseries_json": "data/cities/seattle/timeseries_12h.json",
      "timeseries_csv": "data/cities/seattle/timeseries_12h.csv",
      "summary_json": "data/cities/seattle/summary.json"
    }
  ],
  "city_summaries": [
    {
      "init": "2026122600",
      "city": {
        "id": "atlanta",
        "market": "Atlanta",
        "display_name": "Atlanta",
        "stadium_area": "Mercedes-Benz Stadium area",
        "state": "GA",
        "lat": 33.7554,
        "lon": -84.4008,
        "state_view": {
          "label": "Georgia",
          "bounds": [
            [
              30.3,
              -85.7
            ],
            [
              35.1,
              -80.7
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 73,
        "grid_j": 170,
        "grid_lat": 33.75,
        "grid_lon": -84.5
      },
      "box_indices": {
        "i0": 71,
        "i1_exclusive": 76,
        "j0": 168,
        "j1_exclusive": 173
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 9.098569869995117,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 11.182069778442383,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 24.90057373046875,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 33.689453125,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.065035820007324,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 7.742053031921387,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.18433928489685059,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3127753734588623,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.004404783248901367,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.006860494613647461,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0006258487701416016,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0009953975677490234,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/atlanta/timeseries_12h.json",
        "timeseries_csv": "data/cities/atlanta/timeseries_12h.csv",
        "summary_json": "data/cities/atlanta/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "boston_foxborough",
        "market": "Boston / Foxborough",
        "display_name": "Boston / Foxborough",
        "stadium_area": "Gillette Stadium area",
        "state": "MA",
        "lat": 42.0909,
        "lon": -71.2643,
        "state_view": {
          "label": "Massachusetts",
          "bounds": [
            [
              41.2,
              -73.6
            ],
            [
              42.95,
              -69.8
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 40,
        "grid_j": 223,
        "grid_lat": 42.0,
        "grid_lon": -71.25
      },
      "box_indices": {
        "i0": 38,
        "i1_exclusive": 43,
        "j0": 221,
        "j1_exclusive": 226
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 35.08234786987305,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 36.650245666503906,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 98.70448303222656,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 99.39385986328125,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 76.28582763671875,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 81.66331481933594,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.521255493164062,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 12.9561185836792,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.9375512599945068,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.6042888164520264,
            "lead_hour": 78,
            "valid_time": "2026-12-29 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08445382118225098,
            "lead_hour": 78,
            "valid_time": "2026-12-29 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.142747163772583,
            "lead_hour": 78,
            "valid_time": "2026-12-29 06:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/boston_foxborough/timeseries_12h.json",
        "timeseries_csv": "data/cities/boston_foxborough/timeseries_12h.csv",
        "summary_json": "data/cities/boston_foxborough/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "dallas_arlington",
        "market": "Dallas / Arlington",
        "display_name": "Dallas / Arlington",
        "stadium_area": "AT&T Stadium area",
        "state": "TX",
        "lat": 32.7473,
        "lon": -97.0945,
        "state_view": {
          "label": "Texas",
          "bounds": [
            [
              25.8,
              -106.7
            ],
            [
              36.6,
              -93.5
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 77,
        "grid_j": 120,
        "grid_lat": 32.75,
        "grid_lon": -97.0
      },
      "box_indices": {
        "i0": 75,
        "i1_exclusive": 80,
        "j0": 118,
        "j1_exclusive": 123
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 4.785226821899414,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.214432239532471,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.389249801635742,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 12.543243408203125,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.886216163635254,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.321627616882324,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.2000799179077148,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.299971342086792,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.2146601676940918,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.23287534713745117,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.07398128509521484,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.07953643798828125,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/dallas_arlington/timeseries_12h.json",
        "timeseries_csv": "data/cities/dallas_arlington/timeseries_12h.csv",
        "summary_json": "data/cities/dallas_arlington/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "houston",
        "market": "Houston",
        "display_name": "Houston",
        "stadium_area": "NRG Stadium area",
        "state": "TX",
        "lat": 29.6847,
        "lon": -95.4107,
        "state_view": {
          "label": "Texas",
          "bounds": [
            [
              25.8,
              -106.7
            ],
            [
              36.6,
              -93.5
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 89,
        "grid_j": 126,
        "grid_lat": 29.75,
        "grid_lon": -95.5
      },
      "box_indices": {
        "i0": 87,
        "i1_exclusive": 92,
        "j0": 124,
        "j1_exclusive": 129
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 2.3459532260894775,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.9519169330596924,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.397689342498779,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 6.84434175491333,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.2236883640289307,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.909994125366211,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.5481123924255371,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7229387760162354,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03330707550048828,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.06979107856750488,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.006687641143798828,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.016736984252929688,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/houston/timeseries_12h.json",
        "timeseries_csv": "data/cities/houston/timeseries_12h.csv",
        "summary_json": "data/cities/houston/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "kansas_city",
        "market": "Kansas City",
        "display_name": "Kansas City",
        "stadium_area": "Arrowhead Stadium area",
        "state": "MO",
        "lat": 39.049,
        "lon": -94.4839,
        "state_view": {
          "label": "Missouri",
          "bounds": [
            [
              35.9,
              -95.8
            ],
            [
              40.7,
              -89.0
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 52,
        "grid_j": 130,
        "grid_lat": 39.0,
        "grid_lon": -94.5
      },
      "box_indices": {
        "i0": 50,
        "i1_exclusive": 55,
        "j0": 128,
        "j1_exclusive": 133
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 4.870163917541504,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.040430068969727,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.815136909484863,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 12.296753883361816,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.117345809936523,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.3671369552612305,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.6602764129638672,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7246434688568115,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.09335875511169434,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.11069178581237793,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.021773576736450195,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.030088424682617188,
            "lead_hour": 192,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/kansas_city/timeseries_12h.json",
        "timeseries_csv": "data/cities/kansas_city/timeseries_12h.csv",
        "summary_json": "data/cities/kansas_city/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "los_angeles_inglewood",
        "market": "Los Angeles / Inglewood",
        "display_name": "Los Angeles / Inglewood",
        "stadium_area": "SoFi Stadium area",
        "state": "CA",
        "lat": 33.9535,
        "lon": -118.3392,
        "state_view": {
          "label": "California",
          "bounds": [
            [
              32.3,
              -124.6
            ],
            [
              42.1,
              -114.0
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 72,
        "grid_j": 35,
        "grid_lat": 34.0,
        "grid_lon": -118.25
      },
      "box_indices": {
        "i0": 70,
        "i1_exclusive": 75,
        "j0": 33,
        "j1_exclusive": 38
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 21.715194702148438,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          },
          "box_max_peak": {
            "value": 23.548974990844727,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 60.48931884765625,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          },
          "box_max_peak": {
            "value": 65.45747375488281,
            "lead_hour": 126,
            "valid_time": "2026-12-31 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 32.07210159301758,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          },
          "box_max_peak": {
            "value": 35.94529724121094,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.996397972106934,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          },
          "box_max_peak": {
            "value": 9.207797050476074,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 7.123219966888428,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          },
          "box_max_peak": {
            "value": 24.018413543701172,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.7782559394836426,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.742256164550781,
            "lead_hour": 132,
            "valid_time": "2026-12-31 12:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/los_angeles_inglewood/timeseries_12h.json",
        "timeseries_csv": "data/cities/los_angeles_inglewood/timeseries_12h.csv",
        "summary_json": "data/cities/los_angeles_inglewood/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "miami_gardens",
        "market": "Miami / Miami Gardens",
        "display_name": "Miami / Miami Gardens",
        "stadium_area": "Hard Rock Stadium area",
        "state": "FL",
        "lat": 25.958,
        "lon": -80.2389,
        "state_view": {
          "label": "Florida",
          "bounds": [
            [
              24.4,
              -87.8
            ],
            [
              31.1,
              -79.8
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 104,
        "grid_j": 187,
        "grid_lat": 26.0,
        "grid_lon": -80.25
      },
      "box_indices": {
        "i0": 102,
        "i1_exclusive": 107,
        "j0": 185,
        "j1_exclusive": 190
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 1.4568370580673218,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.5653661489486694,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.585899829864502,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.8013110160827637,
            "lead_hour": 48,
            "valid_time": "2026-12-28 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.6988167762756348,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6988167762756348,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.11366009712219238,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.11366009712219238,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0016629695892333984,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0016629695892333984,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00023245811462402344,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00023245811462402344,
            "lead_hour": 186,
            "valid_time": "2027-01-02 18:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/miami_gardens/timeseries_12h.json",
        "timeseries_csv": "data/cities/miami_gardens/timeseries_12h.csv",
        "summary_json": "data/cities/miami_gardens/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "new_york_new_jersey",
        "market": "New York / New Jersey",
        "display_name": "New York / New Jersey",
        "stadium_area": "MetLife Stadium area",
        "state": "NJ",
        "lat": 40.8135,
        "lon": -74.0745,
        "state_view": {
          "label": "New Jersey",
          "bounds": [
            [
              38.9,
              -75.6
            ],
            [
              41.4,
              -73.8
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 45,
        "grid_j": 212,
        "grid_lat": 40.75,
        "grid_lon": -74.0
      },
      "box_indices": {
        "i0": 43,
        "i1_exclusive": 48,
        "j0": 210,
        "j1_exclusive": 215
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 24.068952560424805,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 30.12957763671875,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 84.1607894897461,
            "lead_hour": 72,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 94.13153839111328,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 39.3748893737793,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 59.368961334228516,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.003472089767456,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.296151161193848,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1207113265991211,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.4742145538330078,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.006109476089477539,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.040978193283081055,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/new_york_new_jersey/timeseries_12h.json",
        "timeseries_csv": "data/cities/new_york_new_jersey/timeseries_12h.csv",
        "summary_json": "data/cities/new_york_new_jersey/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "philadelphia",
        "market": "Philadelphia",
        "display_name": "Philadelphia",
        "stadium_area": "Lincoln Financial Field area",
        "state": "PA",
        "lat": 39.9008,
        "lon": -75.1675,
        "state_view": {
          "label": "Pennsylvania",
          "bounds": [
            [
              39.6,
              -80.6
            ],
            [
              42.3,
              -74.6
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 48,
        "grid_j": 207,
        "grid_lat": 40.0,
        "grid_lon": -75.25
      },
      "box_indices": {
        "i0": 46,
        "i1_exclusive": 51,
        "j0": 205,
        "j1_exclusive": 210
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 24.453155517578125,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 32.47993087768555,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 84.5816421508789,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 97.05472564697266,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 40.639896392822266,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 67.8380355834961,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.246527910232544,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.890706062316895,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.2219855785369873,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7086455821990967,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.018227100372314453,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0733792781829834,
            "lead_hour": 66,
            "valid_time": "2026-12-28 18:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/philadelphia/timeseries_12h.json",
        "timeseries_csv": "data/cities/philadelphia/timeseries_12h.csv",
        "summary_json": "data/cities/philadelphia/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "san_francisco_santa_clara",
        "market": "San Francisco Bay Area / Santa Clara",
        "display_name": "San Francisco Bay Area / Santa Clara",
        "stadium_area": "Levi's Stadium area",
        "state": "CA",
        "lat": 37.403,
        "lon": -121.97,
        "state_view": {
          "label": "California",
          "bounds": [
            [
              32.3,
              -124.6
            ],
            [
              42.1,
              -114.0
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 58,
        "grid_j": 20,
        "grid_lat": 37.5,
        "grid_lon": -122.0
      },
      "box_indices": {
        "i0": 56,
        "i1_exclusive": 61,
        "j0": 18,
        "j1_exclusive": 23
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 26.26683235168457,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 27.92099952697754,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 80.28756713867188,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 85.81312561035156,
            "lead_hour": 24,
            "valid_time": "2026-12-27 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 44.34895324707031,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 48.75213623046875,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.8660430908203125,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 9.26572036743164,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 25.410747528076172,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 41.11034393310547,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 11.57955551147461,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 27.266143798828125,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/san_francisco_santa_clara/timeseries_12h.json",
        "timeseries_csv": "data/cities/san_francisco_santa_clara/timeseries_12h.csv",
        "summary_json": "data/cities/san_francisco_santa_clara/summary.json"
      },
      "is_sample_data": false
    },
    {
      "init": "2026122600",
      "city": {
        "id": "seattle",
        "market": "Seattle",
        "display_name": "Seattle",
        "stadium_area": "Lumen Field area",
        "state": "WA",
        "lat": 47.5952,
        "lon": -122.3316,
        "state_view": {
          "label": "Washington",
          "bounds": [
            [
              45.5,
              -124.9
            ],
            [
              49.1,
              -116.8
            ]
          ]
        }
      },
      "nearest_grid": {
        "grid_i": 18,
        "grid_j": 19,
        "grid_lat": 47.5,
        "grid_lon": -122.25
      },
      "box_indices": {
        "i0": 16,
        "i1_exclusive": 21,
        "j0": 17,
        "j1_exclusive": 22
      },
      "n_records": 186,
      "n_lead_records": 31,
      "products": [
        {
          "product_id": "expected_precip",
          "product_label": "Expected precipitation",
          "units": "mm per 12h",
          "nearest_peak": {
            "value": 8.900507926940918,
            "lead_hour": 24,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 12.03473949432373,
            "lead_hour": 24,
            "valid_time": "2026-12-27 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 20.13141441345215,
            "lead_hour": 24,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 39.23354721069336,
            "lead_hour": 24,
            "valid_time": "2026-12-27 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.794374942779541,
            "lead_hour": 24,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.457348823547363,
            "lead_hour": 24,
            "valid_time": "2026-12-27 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.02887248992919922,
            "lead_hour": 138,
            "valid_time": "2026-12-31 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1069188117980957,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.06785392761230469,
            "lead_hour": 138,
            "valid_time": "2026-12-31 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2431631088256836,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.011843442916870117,
            "lead_hour": 138,
            "valid_time": "2026-12-31 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04518628120422363,
            "lead_hour": 114,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        }
      ],
      "files": {
        "timeseries_json": "data/cities/seattle/timeseries_12h.json",
        "timeseries_csv": "data/cities/seattle/timeseries_12h.csv",
        "summary_json": "data/cities/seattle/summary.json"
      },
      "is_sample_data": false
    }
  ],
  "notes": [
    "Values are extracted from the nearest ANN12-v4 grid point and a 5x5 grid-cell box centered on that grid point.",
    "Probability products use percent variables from the ANN12-v4 NetCDF.",
    "This file is generated offline from the selected INIT/run and committed to GitHub Pages."
  ]
};
