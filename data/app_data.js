window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026123000",
  "created_utc": "2026-12-30 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026123000/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026123000_with_2yr5yrARI.nc",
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
      "init": "2026123000",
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
            "value": 7.3727264404296875,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.257781982421875,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 18.743574142456055,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 21.121097564697266,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.490754127502441,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.852696418762207,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.4983594417572021,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.918870210647583,
            "lead_hour": 144,
            "valid_time": "2027-01-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.3452718257904053,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.36763548851013184,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1757979393005371,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.18783807754516602,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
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
      "init": "2026123000",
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
            "value": 4.0967512130737305,
            "lead_hour": 96,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.000899314880371,
            "lead_hour": 96,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.256359100341797,
            "lead_hour": 96,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.668475151062012,
            "lead_hour": 96,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.606130599975586,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.6829609870910645,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.19975900650024414,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2131342887878418,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.040596723556518555,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05304217338562012,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00889897346496582,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.012928247451782227,
            "lead_hour": 186,
            "valid_time": "2027-01-06 18:00 UTC"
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
      "init": "2026123000",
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
            "value": 7.578455924987793,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.901881217956543,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 19.566232681274414,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 23.745800018310547,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.346785068511963,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.877050399780273,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.2737691402435303,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4755964279174805,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.13293027877807617,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.14151930809020996,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.031691789627075195,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03445148468017578,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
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
      "init": "2026123000",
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
            "value": 8.060343742370605,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.765545845031738,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 20.29339027404785,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 25.22854232788086,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.802593231201172,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 11.093789100646973,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.0686864852905273,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.5746166706085205,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.09453296661376953,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.14560818672180176,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.015330314636230469,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.027871131896972656,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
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
      "init": "2026123000",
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
            "value": 10.319719314575195,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 10.70700740814209,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 30.102825164794922,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 31.534528732299805,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.2312116622924805,
            "lead_hour": 114,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.251619338989258,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.434720516204834,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.49591660499572754,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.017887353897094727,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.027197599411010742,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0015139579772949219,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.002562999725341797,
            "lead_hour": 120,
            "valid_time": "2027-01-04 00:00 UTC"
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
      "init": "2026123000",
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
            "value": 32.87510681152344,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 40.54096221923828,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 90.97469329833984,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 96.94001007080078,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 61.259796142578125,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 77.52185821533203,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 14.666003227233887,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 25.811201095581055,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 12.764501571655273,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 61.00480651855469,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.8490891456604004,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 39.339054107666016,
            "lead_hour": 78,
            "valid_time": "2027-01-02 06:00 UTC"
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
      "init": "2026123000",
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
            "value": 2.539794921875,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.8828413486480713,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.819046497344971,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 6.5572381019592285,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.5621652603149414,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.037470579147339,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.6859958171844482,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.8895397186279297,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.04060864448547363,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10269284248352051,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.011259317398071289,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03808140754699707,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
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
      "init": "2026123000",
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
            "value": 3.0826268196105957,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.4597842693328857,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.961251258850098,
            "lead_hour": 174,
            "valid_time": "2027-01-06 06:00 UTC"
          },
          "box_max_peak": {
            "value": 6.741833686828613,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8170297145843506,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.937246322631836,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.24206042289733887,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.25360584259033203,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03831982612609863,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04615187644958496,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.008499622344970703,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.010675191879272461,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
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
      "init": "2026123000",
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
            "value": 3.090808868408203,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.9159815311431885,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.852161884307861,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.729923725128174,
            "lead_hour": 156,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.960521936416626,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.244877815246582,
            "lead_hour": 156,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.22228360176086426,
            "lead_hour": 162,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.277101993560791,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.043964385986328125,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.07246136665344238,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.012165307998657227,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.021588802337646484,
            "lead_hour": 192,
            "valid_time": "2027-01-07 00:00 UTC"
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
      "init": "2026123000",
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
            "value": 32.385009765625,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 37.691436767578125,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 97.62831115722656,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 98.97734069824219,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 68.79631805419922,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 80.73176574707031,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.949465751647949,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 16.725969314575195,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 38.713966369628906,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 75.10191345214844,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 13.91480541229248,
            "lead_hour": 12,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 54.209102630615234,
            "lead_hour": 12,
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
      "init": "2026123000",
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
            "value": 21.408205032348633,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 27.887361526489258,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 60.89598083496094,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 76.38265228271484,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 31.523609161376953,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 45.73054504394531,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.303297519683838,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 12.344789505004883,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 11.109119415283203,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 18.213998794555664,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 4.657435417175293,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 8.072673797607422,
            "lead_hour": 180,
            "valid_time": "2027-01-06 12:00 UTC"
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
