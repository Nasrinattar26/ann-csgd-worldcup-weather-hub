window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026121900",
  "created_utc": "2026-12-19 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026121900/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026121900_with_2yr5yrARI.nc",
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
      "init": "2026121900",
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
            "value": 16.132028579711914,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 17.42064094543457,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 43.676971435546875,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 47.61403274536133,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 21.343505859375,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 23.68745231628418,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.295830726623535,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 6.2256574630737305,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.1620044708251953,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.3419926166534424,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.532233715057373,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6044507026672363,
            "lead_hour": 132,
            "valid_time": "2026-12-24 12:00 UTC"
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
      "init": "2026121900",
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
            "value": 21.333454132080078,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 22.954504013061523,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 65.78094482421875,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 71.7659683227539,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 31.533967971801758,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 35.578739166259766,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.252718925476074,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 6.022024154663086,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.0321319103240967,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4228224754333496,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.19385814666748047,
            "lead_hour": 144,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.32112598419189453,
            "lead_hour": 156,
            "valid_time": "2026-12-25 12:00 UTC"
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
      "init": "2026121900",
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
            "value": 3.1239328384399414,
            "lead_hour": 96,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.783008337020874,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.874185562133789,
            "lead_hour": 96,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.770572662353516,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.9022583961486816,
            "lead_hour": 96,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.8133153915405273,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.20133256912231445,
            "lead_hour": 96,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.4249095916748047,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01302957534790039,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0341951847076416,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.002396106719970703,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00661015510559082,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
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
      "init": "2026121900",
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
            "value": 5.485513687133789,
            "lead_hour": 54,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 13.331756591796875,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 13.480377197265625,
            "lead_hour": 54,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 36.80522918701172,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.7347187995910645,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 16.090864181518555,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9426891803741455,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.4996211528778076,
            "lead_hour": 54,
            "valid_time": "2026-12-21 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0315546989440918,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.11333823204040527,
            "lead_hour": 54,
            "valid_time": "2026-12-21 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.004303455352783203,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.016510486602783203,
            "lead_hour": 54,
            "valid_time": "2026-12-21 06:00 UTC"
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
      "init": "2026121900",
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
            "value": 11.434403419494629,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 12.328453063964844,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 34.76072692871094,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 38.46052169799805,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.609938621520996,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 10.206741333007812,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.411146879196167,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6178379058837891,
            "lead_hour": 102,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.015658140182495117,
            "lead_hour": 108,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02486109733581543,
            "lead_hour": 108,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0017285346984863281,
            "lead_hour": 108,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0035643577575683594,
            "lead_hour": 108,
            "valid_time": "2026-12-23 12:00 UTC"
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
      "init": "2026121900",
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
            "value": 1.3238528966903687,
            "lead_hour": 60,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.9356846809387207,
            "lead_hour": 66,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.2802064418792725,
            "lead_hour": 60,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.379310131072998,
            "lead_hour": 66,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.10098814964294434,
            "lead_hour": 60,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2383410930633545,
            "lead_hour": 66,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.0009357929229736328,
            "lead_hour": 60,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0033974647521972656,
            "lead_hour": 66,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0006496906280517578,
            "lead_hour": 60,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03666281700134277,
            "lead_hour": 66,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.5762786865234375e-05,
            "lead_hour": 60,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00578761100769043,
            "lead_hour": 66,
            "valid_time": "2026-12-21 18:00 UTC"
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
      "init": "2026121900",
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
            "value": 4.503714084625244,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 5.306695938110352,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.210186004638672,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 12.290847778320312,
            "lead_hour": 90,
            "valid_time": "2026-12-22 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.007678031921387,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 5.960965156555176,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.604914665222168,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.9531846046447754,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.12630820274353027,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3113210201263428,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03992319107055664,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1272141933441162,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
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
      "init": "2026121900",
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
            "value": 20.475522994995117,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 23.490074157714844,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 61.47871780395508,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 72.87294006347656,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 29.590618133544922,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 36.91214370727539,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.463165283203125,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 6.6400346755981445,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.8953452110290527,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.2703239917755127,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1834273338317871,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2695322036743164,
            "lead_hour": 138,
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
      "init": "2026121900",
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
            "value": 17.231904983520508,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 21.10270881652832,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 51.86572265625,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 63.946903228759766,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 22.561805725097656,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 31.01274299621582,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.6863088607788086,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 6.087011337280273,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.7416665554046631,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.489710807800293,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.18352270126342773,
            "lead_hour": 138,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.41321516036987305,
            "lead_hour": 138,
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
      "init": "2026121900",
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
            "value": 6.521005630493164,
            "lead_hour": 54,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 8.026148796081543,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.94666862487793,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 20.923763275146484,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.840224266052246,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.858133316040039,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9974241256713867,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4225423336029053,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.0434489250183105,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.0434489250183105,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.4079093933105469,
            "lead_hour": 162,
            "valid_time": "2026-12-25 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.895153522491455,
            "lead_hour": 192,
            "valid_time": "2026-12-27 00:00 UTC"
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
      "init": "2026121900",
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
            "value": 12.441285133361816,
            "lead_hour": 150,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 27.24294662475586,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 36.65728759765625,
            "lead_hour": 150,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 93.24787139892578,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.988656997680664,
            "lead_hour": 150,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 51.41212463378906,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.9369125366210938,
            "lead_hour": 156,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.361189365386963,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.258788585662842,
            "lead_hour": 156,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 8.309549331665039,
            "lead_hour": 48,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.1195361614227295,
            "lead_hour": 156,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.5095531940460205,
            "lead_hour": 156,
            "valid_time": "2026-12-25 12:00 UTC"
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
