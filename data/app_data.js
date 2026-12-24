window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026122400",
  "created_utc": "2026-12-24 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026122400/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026122400_with_2yr5yrARI.nc",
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
      "init": "2026122400",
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
            "value": 8.019025802612305,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.883856773376465,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 18.343799591064453,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 44.374977111816406,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.6285300254821777,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.364803314208984,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3059566020965576,
            "lead_hour": 186,
            "valid_time": "2026-12-31 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.896155834197998,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.06101727485656738,
            "lead_hour": 186,
            "valid_time": "2026-12-31 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0642538070678711,
            "lead_hour": 186,
            "valid_time": "2026-12-31 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.027501583099365234,
            "lead_hour": 186,
            "valid_time": "2026-12-31 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.029361248016357422,
            "lead_hour": 186,
            "valid_time": "2026-12-31 18:00 UTC"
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
      "init": "2026122400",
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
            "value": 44.49028396606445,
            "lead_hour": 30,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 46.67388916015625,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.96521759033203,
            "lead_hour": 30,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 99.98542022705078,
            "lead_hour": 30,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 94.95864868164062,
            "lead_hour": 30,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 96.45748138427734,
            "lead_hour": 30,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 28.848283767700195,
            "lead_hour": 30,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 35.36208724975586,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.120976686477661,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.29499626159668,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.23410916328430176,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5499064922332764,
            "lead_hour": 36,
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
      "init": "2026122400",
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
            "value": 0.5279248952865601,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5608760118484497,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.835186243057251,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9327709674835205,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.15380382537841797,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.18529295921325684,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.008058547973632812,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.011235475540161133,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00019073486328125,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0002562999725341797,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.7881393432617188e-05,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.384185791015625e-05,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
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
      "init": "2026122400",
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
            "value": 0.8703727722167969,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4083963632583618,
            "lead_hour": 168,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8369615077972412,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.1429290771484375,
            "lead_hour": 168,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.5672216415405273,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.119321584701538,
            "lead_hour": 168,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.07954239845275879,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.20355582237243652,
            "lead_hour": 168,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00133514404296875,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.004184246063232422,
            "lead_hour": 168,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0001251697540283203,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0004649162292480469,
            "lead_hour": 168,
            "valid_time": "2026-12-31 00:00 UTC"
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
      "init": "2026122400",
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
            "value": 0.9851822257041931,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1359150409698486,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.750117540359497,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.0823419094085693,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3721475601196289,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.46685338020324707,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.02530813217163086,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03667473793029785,
            "lead_hour": 168,
            "valid_time": "2026-12-31 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0014185905456542969,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.002276897430419922,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00016689300537109375,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00035762786865234375,
            "lead_hour": 162,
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
      "init": "2026122400",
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
            "value": 18.141794204711914,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          },
          "box_max_peak": {
            "value": 19.566606521606445,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 45.128543853759766,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          },
          "box_max_peak": {
            "value": 49.049312591552734,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 24.726093292236328,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          },
          "box_max_peak": {
            "value": 27.162588119506836,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.020013809204102,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.958995819091797,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 7.340812683105469,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          },
          "box_max_peak": {
            "value": 18.247873306274414,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.630685806274414,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
          },
          "box_max_peak": {
            "value": 11.437786102294922,
            "lead_hour": 192,
            "valid_time": "2027-01-01 00:00 UTC"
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
      "init": "2026122400",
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
            "value": 4.8644537925720215,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.367774963378906,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.70669174194336,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.133687019348145,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.2136311531066895,
            "lead_hour": 90,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.497122764587402,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9833037853240967,
            "lead_hour": 90,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0779500007629395,
            "lead_hour": 90,
            "valid_time": "2026-12-27 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.033539533615112305,
            "lead_hour": 90,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04725456237792969,
            "lead_hour": 90,
            "valid_time": "2026-12-27 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.007033348083496094,
            "lead_hour": 90,
            "valid_time": "2026-12-27 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.014477968215942383,
            "lead_hour": 90,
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
      "init": "2026122400",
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
            "value": 47.1832389831543,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 48.360591888427734,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.97445678710938,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 99.98902893066406,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 96.23188018798828,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 97.35674285888672,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 36.375057220458984,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 39.4639892578125,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.256070613861084,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.898428916931152,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.19822120666503906,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.4207611083984375,
            "lead_hour": 18,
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
      "init": "2026122400",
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
            "value": 33.64164352416992,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 44.15886688232422,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 98.69358825683594,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 99.94593048095703,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 73.90808868408203,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 94.13465881347656,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.573126792907715,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 28.332746505737305,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.4597485065460205,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.5324881076812744,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.02402663230895996,
            "lead_hour": 18,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.15785694122314453,
            "lead_hour": 18,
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
      "init": "2026122400",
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
            "value": 25.716447830200195,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 34.68157196044922,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 74.68093872070312,
            "lead_hour": 72,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 88.08518981933594,
            "lead_hour": 36,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 41.115081787109375,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 59.82801818847656,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.21319580078125,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 19.97026824951172,
            "lead_hour": 156,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 25.741374969482422,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 39.11870193481445,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 13.774174690246582,
            "lead_hour": 162,
            "valid_time": "2026-12-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 28.033660888671875,
            "lead_hour": 162,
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
      "init": "2026122400",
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
            "value": 19.122678756713867,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 23.256391525268555,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 75.20014953613281,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 86.6831283569336,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 21.292369842529297,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 36.49764633178711,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3377676010131836,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.327592134475708,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.2231230735778809,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.8383126258850098,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08067488670349121,
            "lead_hour": 12,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.4001140594482422,
            "lead_hour": 12,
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
