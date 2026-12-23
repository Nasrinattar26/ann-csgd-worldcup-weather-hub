window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026122300",
  "created_utc": "2026-12-23 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026122300/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026122300_with_2yr5yrARI.nc",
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
      "init": "2026122300",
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
            "value": 26.177242279052734,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 34.72074508666992,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 81.2667236328125,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 95.1372299194336,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 44.409019470214844,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 68.34036254882812,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.289844512939453,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 15.41479206085205,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.6486296653747559,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1957943439483643,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.16910433769226074,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.22861361503601074,
            "lead_hour": 18,
            "valid_time": "2026-12-23 18:00 UTC"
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
      "init": "2026122300",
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
            "value": 49.51191711425781,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 50.901119232177734,
            "lead_hour": 48,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.9658432006836,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 99.99009704589844,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 96.44760131835938,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 97.82186889648438,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.66926193237305,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 46.13591384887695,
            "lead_hour": 48,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 8.531641960144043,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 11.836260795593262,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.9686052799224854,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 1.9000887870788574,
            "lead_hour": 54,
            "valid_time": "2026-12-25 06:00 UTC"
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
      "init": "2026122300",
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
            "value": 2.410823106765747,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.0335373878479004,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.556207656860352,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.057809829711914,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.234935760498047,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.9431402683258057,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.5035758018493652,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7034659385681152,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08234381675720215,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10738968849182129,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.026971101760864258,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03516674041748047,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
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
      "init": "2026122300",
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
            "value": 3.676774740219116,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.116686820983887,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.804531097412109,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 9.917867660522461,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.547823429107666,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.429536819458008,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9958863258361816,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.285797357559204,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0780344009399414,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10634064674377441,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.018209218978881836,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02797842025756836,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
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
      "init": "2026122300",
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
            "value": 15.882040977478027,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 19.533403396606445,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 63.89922332763672,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 79.99971771240234,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.412866592407227,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 21.12012481689453,
            "lead_hour": 12,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.16551613807678223,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.17549991607666016,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01842975616455078,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02339482307434082,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00362396240234375,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.004881620407104492,
            "lead_hour": 186,
            "valid_time": "2026-12-30 18:00 UTC"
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
      "init": "2026122300",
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
            "value": 11.509084701538086,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.914634704589844,
            "lead_hour": 192,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 31.70652961730957,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
          },
          "box_max_peak": {
            "value": 35.947608947753906,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.872987747192383,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
          },
          "box_max_peak": {
            "value": 17.760986328125,
            "lead_hour": 192,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.333778142929077,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.132806301116943,
            "lead_hour": 192,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.0391643047332764,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
          },
          "box_max_peak": {
            "value": 7.079291343688965,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.7994115352630615,
            "lead_hour": 192,
            "valid_time": "2026-12-31 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.5609006881713867,
            "lead_hour": 156,
            "valid_time": "2026-12-29 12:00 UTC"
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
      "init": "2026122300",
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
            "value": 5.06867790222168,
            "lead_hour": 60,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.487181663513184,
            "lead_hour": 60,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.317973136901855,
            "lead_hour": 60,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.448649406433105,
            "lead_hour": 60,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.319934844970703,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 5.473381042480469,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.4572203159332275,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.491987705230713,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.07489323616027832,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.13370513916015625,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.019162893295288086,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04661679267883301,
            "lead_hour": 114,
            "valid_time": "2026-12-27 18:00 UTC"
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
      "init": "2026122300",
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
            "value": 49.38783264160156,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 51.17045593261719,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.95987701416016,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 99.9794692993164,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 96.22439575195312,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 97.30296325683594,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.3489990234375,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 46.86122131347656,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 5.7381272315979,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.689362525939941,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.5614280700683594,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.890660285949707,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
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
      "init": "2026122300",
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
            "value": 37.49288558959961,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 44.33481979370117,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.37808227539062,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 99.89794158935547,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 82.57258605957031,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 93.0327377319336,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 14.989447593688965,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 29.479307174682617,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.2219250202178955,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.271859884262085,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.09091496467590332,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.32529234886169434,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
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
      "init": "2026122300",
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
            "value": 26.5260066986084,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 34.833778381347656,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 81.17862701416016,
            "lead_hour": 96,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 89.12932586669922,
            "lead_hour": 96,
            "valid_time": "2026-12-27 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.683345794677734,
            "lead_hour": 96,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 57.96653747558594,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.11094856262207,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 21.080244064331055,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 27.463031768798828,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 41.069496154785156,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 15.761703491210938,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 29.76502227783203,
            "lead_hour": 180,
            "valid_time": "2026-12-30 12:00 UTC"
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
      "init": "2026122300",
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
            "value": 20.03034019470215,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 24.06270980834961,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 76.99552154541016,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 85.9288558959961,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 24.974023818969727,
            "lead_hour": 42,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 39.474361419677734,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.7982492446899414,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.387624979019165,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.305293083190918,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.822414398193359,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.24605393409729004,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.8749485015869141,
            "lead_hour": 36,
            "valid_time": "2026-12-24 12:00 UTC"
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
