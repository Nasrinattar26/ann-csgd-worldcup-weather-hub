window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026121500",
  "created_utc": "2026-12-15 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026121500/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026121500_with_2yr5yrARI.nc",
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
      "init": "2026121500",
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
            "value": 3.6897380352020264,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.667774677276611,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.664190292358398,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          },
          "box_max_peak": {
            "value": 11.25827407836914,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.0075430870056152,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.154384136199951,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.4942893981933594,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7541656494140625,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.07982850074768066,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.12489557266235352,
            "lead_hour": 132,
            "valid_time": "2026-12-20 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03212690353393555,
            "lead_hour": 126,
            "valid_time": "2026-12-20 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04749894142150879,
            "lead_hour": 132,
            "valid_time": "2026-12-20 12:00 UTC"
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
      "init": "2026121500",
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
            "value": 19.02650260925293,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 19.230880737304688,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 85.6575927734375,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 86.30831909179688,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 14.724570274353027,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 15.699023246765137,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3164231777191162,
            "lead_hour": 156,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3975868225097656,
            "lead_hour": 156,
            "valid_time": "2026-12-21 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.061953067779541016,
            "lead_hour": 156,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0937044620513916,
            "lead_hour": 156,
            "valid_time": "2026-12-21 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.013005733489990234,
            "lead_hour": 156,
            "valid_time": "2026-12-21 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.01957416534423828,
            "lead_hour": 156,
            "valid_time": "2026-12-21 12:00 UTC"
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
      "init": "2026121500",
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
            "value": 0.703924834728241,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.2018340826034546,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.184016466140747,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.3579835891723633,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.23612380027770996,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5958080291748047,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.014334917068481445,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05624890327453613,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00040531158447265625,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.002020597457885742,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 4.172325134277344e-05,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00030994415283203125,
            "lead_hour": 114,
            "valid_time": "2026-12-19 18:00 UTC"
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
      "init": "2026121500",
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
            "value": 1.8411226272583008,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.0662736892700195,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.0919599533081055,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 7.114732265472412,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.6084492206573486,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.7301371097564697,
            "lead_hour": 108,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.350421667098999,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5834341049194336,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.015842914581298828,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.026088953018188477,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.002658367156982422,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.004929304122924805,
            "lead_hour": 192,
            "valid_time": "2026-12-23 00:00 UTC"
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
      "init": "2026121500",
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
            "value": 0.43696221709251404,
            "lead_hour": 96,
            "valid_time": "2026-12-19 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7644038796424866,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.26761889457702637,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.8254051208496094,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.01634955406188965,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.08488893508911133,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.00010132789611816406,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0014007091522216797,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.7881393432617188e-05,
            "lead_hour": 102,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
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
      "init": "2026121500",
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
            "value": 3.44722580909729,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 4.0847368240356445,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.048266410827637,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 9.716468811035156,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.799534797668457,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.5671591758728027,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.4647970199584961,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6500005722045898,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.40561556816101074,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.012377977371216,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1393437385559082,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.980532169342041,
            "lead_hour": 180,
            "valid_time": "2026-12-22 12:00 UTC"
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
      "init": "2026121500",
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
            "value": 27.4461612701416,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 38.329261779785156,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 65.94010162353516,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 90.90288543701172,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 41.07939529418945,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 67.00066375732422,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.087932586669922,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 24.60125732421875,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.9105205535888672,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 2.1133601665496826,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.22252798080444336,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7022619247436523,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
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
      "init": "2026121500",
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
            "value": 10.626470565795898,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 12.375123977661133,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 29.37917709350586,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 42.148826599121094,
            "lead_hour": 12,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.3297975063323975,
            "lead_hour": 36,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.0545830726623535,
            "lead_hour": 36,
            "valid_time": "2026-12-16 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.06541609764099121,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.09551644325256348,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.006264448165893555,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.009590387344360352,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0009119510650634766,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0016033649444580078,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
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
      "init": "2026121500",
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
            "value": 11.14317512512207,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 12.045567512512207,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 33.64888381958008,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 39.46912384033203,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.19612717628479,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.3859610557556152,
            "lead_hour": 30,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.007164478302001953,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.028568506240844727,
            "lead_hour": 144,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0006377696990966797,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.003719329833984375,
            "lead_hour": 144,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 8.344650268554688e-05,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0007212162017822266,
            "lead_hour": 144,
            "valid_time": "2026-12-21 00:00 UTC"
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
      "init": "2026121500",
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
            "value": 2.866286277770996,
            "lead_hour": 168,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.007047176361084,
            "lead_hour": 174,
            "valid_time": "2026-12-22 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.449341773986816,
            "lead_hour": 168,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.494638442993164,
            "lead_hour": 174,
            "valid_time": "2026-12-22 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.9893765449523926,
            "lead_hour": 168,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.318852186203003,
            "lead_hour": 174,
            "valid_time": "2026-12-22 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.2638697624206543,
            "lead_hour": 168,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5486369132995605,
            "lead_hour": 174,
            "valid_time": "2026-12-22 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.9399235248565674,
            "lead_hour": 168,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.093524694442749,
            "lead_hour": 174,
            "valid_time": "2026-12-22 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.39018988609313965,
            "lead_hour": 168,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.599825382232666,
            "lead_hour": 174,
            "valid_time": "2026-12-22 06:00 UTC"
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
      "init": "2026121500",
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
            "value": 11.407283782958984,
            "lead_hour": 132,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 26.446481704711914,
            "lead_hour": 108,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 34.24219512939453,
            "lead_hour": 90,
            "valid_time": "2026-12-18 18:00 UTC"
          },
          "box_max_peak": {
            "value": 82.84468078613281,
            "lead_hour": 108,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.087227821350098,
            "lead_hour": 132,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 45.45681381225586,
            "lead_hour": 108,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.8152902126312256,
            "lead_hour": 132,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 7.05561637878418,
            "lead_hour": 108,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.6563832759857178,
            "lead_hour": 132,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 12.561720848083496,
            "lead_hour": 108,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.39208531379699707,
            "lead_hour": 138,
            "valid_time": "2026-12-20 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.7108302116394043,
            "lead_hour": 108,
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
