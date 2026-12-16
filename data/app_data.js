window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026121600",
  "created_utc": "2026-12-16 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026121600/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026121600_with_2yr5yrARI.nc",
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
      "init": "2026121600",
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
            "value": 10.658449172973633,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 12.32558822631836,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 25.380050659179688,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 30.256938934326172,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 13.078445434570312,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 15.484213829040527,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.253494739532471,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.068731307983398,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.3829708099365234,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4837145805358887,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.7916927337646484,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.8601963520050049,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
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
      "init": "2026121600",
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
            "value": 6.707210540771484,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 9.683093070983887,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.907403469085693,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 23.267370223999023,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.132159471511841,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.2098422050476074,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.30309557914733887,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3255128860473633,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0684499740600586,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.08229613304138184,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.016623735427856445,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02123713493347168,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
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
      "init": "2026121600",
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
            "value": 5.327813148498535,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 6.915679454803467,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.53603744506836,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 16.546398162841797,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.771976470947266,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 7.776230812072754,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.6177237033843994,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.2188186645507812,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.34503936767578125,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.43532848358154297,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.13322234153747559,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.15276074409484863,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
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
      "init": "2026121600",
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
            "value": 7.13495397567749,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.8822021484375,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 16.652000427246094,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 20.924711227416992,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.217132568359375,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 10.576873779296875,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.579551935195923,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.398793935775757,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.24515986442565918,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3268778324127197,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.06334781646728516,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0827789306640625,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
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
      "init": "2026121600",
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
            "value": 4.50886869430542,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.209985256195068,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.799521446228027,
            "lead_hour": 180,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 12.731575965881348,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.7576019763946533,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.834872245788574,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.6379604339599609,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9179413318634033,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0971674919128418,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1456618309020996,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.024062395095825195,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04374384880065918,
            "lead_hour": 186,
            "valid_time": "2026-12-23 18:00 UTC"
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
      "init": "2026121600",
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
            "value": 2.223769187927246,
            "lead_hour": 144,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.752330780029297,
            "lead_hour": 144,
            "valid_time": "2026-12-22 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.516190528869629,
            "lead_hour": 144,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.868619918823242,
            "lead_hour": 144,
            "valid_time": "2026-12-22 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.1071741580963135,
            "lead_hour": 144,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.643049716949463,
            "lead_hour": 156,
            "valid_time": "2026-12-22 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.09789466857910156,
            "lead_hour": 156,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1861572265625,
            "lead_hour": 156,
            "valid_time": "2026-12-22 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08172392845153809,
            "lead_hour": 156,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7441878318786621,
            "lead_hour": 150,
            "valid_time": "2026-12-22 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01971721649169922,
            "lead_hour": 156,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.28833746910095215,
            "lead_hour": 150,
            "valid_time": "2026-12-22 06:00 UTC"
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
      "init": "2026121600",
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
            "value": 20.916492462158203,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 23.1417179107666,
            "lead_hour": 42,
            "valid_time": "2026-12-17 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 51.97611999511719,
            "lead_hour": 42,
            "valid_time": "2026-12-17 18:00 UTC"
          },
          "box_max_peak": {
            "value": 61.2426872253418,
            "lead_hour": 42,
            "valid_time": "2026-12-17 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 29.462844848632812,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 34.42486572265625,
            "lead_hour": 42,
            "valid_time": "2026-12-17 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.926420211791992,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 10.675424575805664,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.5753993988037109,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.337134838104248,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.14352798461914062,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5291938781738281,
            "lead_hour": 48,
            "valid_time": "2026-12-18 00:00 UTC"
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
      "init": "2026121600",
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
            "value": 7.215624809265137,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 8.347744941711426,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.025859832763672,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 14.688879013061523,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.780795097351074,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.9137372970581055,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.4474937915802002,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.4851043224334717,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08462667465209961,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.11032819747924805,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.021755695343017578,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.031495094299316406,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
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
      "init": "2026121600",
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
            "value": 5.558714866638184,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 6.638930797576904,
            "lead_hour": 12,
            "valid_time": "2026-12-16 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.392179489135742,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.750515937805176,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.959996461868286,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.0628204345703125,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.5037009716033936,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.511479377746582,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.12674927711486816,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1539468765258789,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.04067420959472656,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0527501106262207,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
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
      "init": "2026121600",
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
            "value": 3.439309597015381,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.966874837875366,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.584232330322266,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 8.991742134094238,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.0292341709136963,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.5113582611083984,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.19828081130981445,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2629101276397705,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.861579179763794,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.2212097644805908,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.3122985363006592,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6220400333404541,
            "lead_hour": 132,
            "valid_time": "2026-12-21 12:00 UTC"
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
      "init": "2026121600",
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
            "value": 10.136371612548828,
            "lead_hour": 30,
            "valid_time": "2026-12-17 06:00 UTC"
          },
          "box_max_peak": {
            "value": 25.981216430664062,
            "lead_hour": 84,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 27.928638458251953,
            "lead_hour": 30,
            "valid_time": "2026-12-17 06:00 UTC"
          },
          "box_max_peak": {
            "value": 85.73468017578125,
            "lead_hour": 84,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.9907405376434326,
            "lead_hour": 78,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 45.16974639892578,
            "lead_hour": 84,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.21989941596984863,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.0115227699279785,
            "lead_hour": 84,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.41841864585876465,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 10.028314590454102,
            "lead_hour": 84,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.11256933212280273,
            "lead_hour": 192,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.298903465270996,
            "lead_hour": 84,
            "valid_time": "2026-12-19 12:00 UTC"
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
