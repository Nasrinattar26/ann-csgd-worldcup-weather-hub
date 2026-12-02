window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026120200",
  "created_utc": "2026-12-02 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026120200/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026120200_with_2yr5yrARI.nc",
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
      "init": "2026120200",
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
            "value": 16.107894897460938,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          },
          "box_max_peak": {
            "value": 23.923683166503906,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 44.90530014038086,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          },
          "box_max_peak": {
            "value": 65.64718627929688,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 21.06071662902832,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          },
          "box_max_peak": {
            "value": 36.584327697753906,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.008423328399658,
            "lead_hour": 126,
            "valid_time": "2026-12-07 06:00 UTC"
          },
          "box_max_peak": {
            "value": 9.734230995178223,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.38472318649292,
            "lead_hour": 126,
            "valid_time": "2026-12-07 06:00 UTC"
          },
          "box_max_peak": {
            "value": 2.086210250854492,
            "lead_hour": 132,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.7267236709594727,
            "lead_hour": 132,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1190533638000488,
            "lead_hour": 132,
            "valid_time": "2026-12-07 12:00 UTC"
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
      "init": "2026120200",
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
            "value": 10.684529304504395,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 12.392975807189941,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 30.125635147094727,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 35.47539138793945,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.550701141357422,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 13.692087173461914,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.3666629791259766,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.089571952819824,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.25752782821655273,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.413668155670166,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.05002617835998535,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10074377059936523,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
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
      "init": "2026120200",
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
            "value": 17.11960220336914,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 19.414764404296875,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 46.667266845703125,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 55.47355270385742,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 23.115015029907227,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 27.44357681274414,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.736809730529785,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 6.068217754364014,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.8476018905639648,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9538590908050537,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.24347901344299316,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.27760863304138184,
            "lead_hour": 108,
            "valid_time": "2026-12-06 12:00 UTC"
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
      "init": "2026120200",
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
            "value": 13.457362174987793,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 17.349199295043945,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 37.79300308227539,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 51.47555923461914,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 16.05066680908203,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 22.94887351989746,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.0246496200561523,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.048585891723633,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1271665096282959,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.21492242813110352,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.023257732391357422,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04723668098449707,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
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
      "init": "2026120200",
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
            "value": 14.54453182220459,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 19.25531768798828,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 45.37383270263672,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 57.21262741088867,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 16.055089950561523,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 26.99756622314453,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.6427457332611084,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 5.062711238861084,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.10272860527038574,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5884766578674316,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.011545419692993164,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1310884952545166,
            "lead_hour": 114,
            "valid_time": "2026-12-06 18:00 UTC"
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
      "init": "2026120200",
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
            "value": 21.774810791015625,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 27.41244125366211,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 77.92117309570312,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 90.46054077148438,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 31.916654586791992,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 50.536800384521484,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.943981647491455,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.778145790100098,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.501530408859253,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 41.443668365478516,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.16936063766479492,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 18.480783462524414,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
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
      "init": "2026120200",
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
            "value": 2.754636764526367,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.754636764526367,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.624210834503174,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.624210834503174,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.3143062591552734,
            "lead_hour": 12,
            "valid_time": "2026-12-02 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.7240405082702637,
            "lead_hour": 96,
            "valid_time": "2026-12-06 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.15169978141784668,
            "lead_hour": 174,
            "valid_time": "2026-12-09 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2948343753814697,
            "lead_hour": 96,
            "valid_time": "2026-12-06 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0030159950256347656,
            "lead_hour": 174,
            "valid_time": "2026-12-09 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.016772747039794922,
            "lead_hour": 96,
            "valid_time": "2026-12-06 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0004947185516357422,
            "lead_hour": 174,
            "valid_time": "2026-12-09 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.003802776336669922,
            "lead_hour": 96,
            "valid_time": "2026-12-06 00:00 UTC"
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
      "init": "2026120200",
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
            "value": 16.095630645751953,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 17.12660789489746,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 48.11990737915039,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 52.511478424072266,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 20.283716201782227,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 22.285062789916992,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.230208158493042,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.6266744136810303,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.4893183708190918,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6100594997406006,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.09632706642150879,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.13987421989440918,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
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
      "init": "2026120200",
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
            "value": 17.27168846130371,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 17.6812744140625,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 52.12487030029297,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 53.737674713134766,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 22.613208770751953,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 23.72681427001953,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.6502957344055176,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.4351043701171875,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.7247447967529297,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.137787103652954,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1771092414855957,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.33233165740966797,
            "lead_hour": 138,
            "valid_time": "2026-12-07 18:00 UTC"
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
      "init": "2026120200",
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
            "value": 7.359097957611084,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.386281967163086,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 16.76093292236328,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 21.443557739257812,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.9111871719360352,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.105705976486206,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.019723176956176758,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.06737709045410156,
            "lead_hour": 66,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.38306713104248047,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0369837284088135,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.050455331802368164,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.285947322845459,
            "lead_hour": 48,
            "valid_time": "2026-12-04 00:00 UTC"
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
      "init": "2026120200",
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
            "value": 4.5985002517700195,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.689042091369629,
            "lead_hour": 42,
            "valid_time": "2026-12-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.74470329284668,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 18.63030242919922,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.083425760269165,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 6.62769079208374,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3337442874908447,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.029670238494873,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.6088376045227051,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.7059087753295898,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.17853975296020508,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6084978580474854,
            "lead_hour": 186,
            "valid_time": "2026-12-09 18:00 UTC"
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
