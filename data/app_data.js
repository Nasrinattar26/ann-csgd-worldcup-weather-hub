window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026121000",
  "created_utc": "2026-12-10 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026121000/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026121000_with_2yr5yrARI.nc",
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
      "init": "2026121000",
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
            "value": 21.99661636352539,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 27.60658836364746,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 57.5972785949707,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 73.62124633789062,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 32.091163635253906,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 44.316802978515625,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.558046340942383,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.145524024963379,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.44181752204895,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.8014957904815674,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.1975347995758057,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.2550711631774902,
            "lead_hour": 108,
            "valid_time": "2026-12-14 12:00 UTC"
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
      "init": "2026121000",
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
            "value": 24.594804763793945,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 26.694128036499023,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 72.13278198242188,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 78.42662048339844,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 39.08380126953125,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 44.56470489501953,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.347254753112793,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 9.426021575927734,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.008354663848877,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.7061820030212402,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.4595160484313965,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6273865699768066,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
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
      "init": "2026121000",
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
            "value": 4.506745338439941,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 6.384922504425049,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.748457908630371,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 16.105091094970703,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.547346591949463,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.476469039916992,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.5145728588104248,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7982432842254639,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.04437565803527832,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0664830207824707,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00947713851928711,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.014281272888183594,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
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
      "init": "2026121000",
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
            "value": 9.788860321044922,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 13.09245491027832,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 25.360774993896484,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 34.10300064086914,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.054116249084473,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 16.311717987060547,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.5157928466796875,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.236454010009766,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.10023713111877441,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.15240907669067383,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.014698505401611328,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.020426511764526367,
            "lead_hour": 96,
            "valid_time": "2026-12-14 00:00 UTC"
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
      "init": "2026121000",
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
            "value": 3.8797764778137207,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          },
          "box_max_peak": {
            "value": 6.349909782409668,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.117353439331055,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          },
          "box_max_peak": {
            "value": 15.712332725524902,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.7163872718811035,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.9996325969696045,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.10079145431518555,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.30565857887268066,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.004416704177856445,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.018006563186645508,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0004172325134277344,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.002580881118774414,
            "lead_hour": 102,
            "valid_time": "2026-12-14 06:00 UTC"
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
      "init": "2026121000",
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
            "value": 0.7550504803657532,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.815504789352417,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.457059383392334,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.6028106212615967,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3702819347381592,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.4207193851470947,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.03586411476135254,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04329085350036621,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.030034780502319336,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.08395910263061523,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.007456541061401367,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.026619434356689453,
            "lead_hour": 192,
            "valid_time": "2026-12-18 00:00 UTC"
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
      "init": "2026121000",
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
            "value": 23.802364349365234,
            "lead_hour": 138,
            "valid_time": "2026-12-15 18:00 UTC"
          },
          "box_max_peak": {
            "value": 24.889741897583008,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 53.561256408691406,
            "lead_hour": 138,
            "valid_time": "2026-12-15 18:00 UTC"
          },
          "box_max_peak": {
            "value": 55.14106750488281,
            "lead_hour": 138,
            "valid_time": "2026-12-15 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 33.072628021240234,
            "lead_hour": 138,
            "valid_time": "2026-12-15 18:00 UTC"
          },
          "box_max_peak": {
            "value": 34.375755310058594,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 13.356590270996094,
            "lead_hour": 138,
            "valid_time": "2026-12-15 18:00 UTC"
          },
          "box_max_peak": {
            "value": 14.476847648620605,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.4582037925720215,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.192269802093506,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.5500555038452148,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4227032661437988,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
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
      "init": "2026121000",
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
            "value": 22.142574310302734,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 23.087646484375,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 69.75630187988281,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 74.74930572509766,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 33.53532028198242,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 36.09440994262695,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.094766616821289,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 6.797397136688232,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.7469356060028076,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1723220348358154,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.15773773193359375,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2696990966796875,
            "lead_hour": 132,
            "valid_time": "2026-12-15 12:00 UTC"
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
      "init": "2026121000",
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
            "value": 19.51622200012207,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 22.040225982666016,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 61.497562408447266,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 69.6552963256836,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 27.14495086669922,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 33.27695846557617,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.837841749191284,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.963934421539307,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.629723072052002,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9707212448120117,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.12694001197814941,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2132713794708252,
            "lead_hour": 126,
            "valid_time": "2026-12-15 06:00 UTC"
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
      "init": "2026121000",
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
            "value": 1.4578545093536377,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.8064669370651245,
            "lead_hour": 174,
            "valid_time": "2026-12-17 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.941572666168213,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.7841856479644775,
            "lead_hour": 174,
            "valid_time": "2026-12-17 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.7712483406066895,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0454952716827393,
            "lead_hour": 174,
            "valid_time": "2026-12-17 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.07758736610412598,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1151740550994873,
            "lead_hour": 174,
            "valid_time": "2026-12-17 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.3288388252258301,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5648016929626465,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.12104511260986328,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2942323684692383,
            "lead_hour": 180,
            "valid_time": "2026-12-17 12:00 UTC"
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
      "init": "2026121000",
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
            "value": 10.636154174804688,
            "lead_hour": 24,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 23.961057662963867,
            "lead_hour": 30,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 30.195415496826172,
            "lead_hour": 24,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 88.76305389404297,
            "lead_hour": 30,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.619760513305664,
            "lead_hour": 168,
            "valid_time": "2026-12-17 00:00 UTC"
          },
          "box_max_peak": {
            "value": 39.16719055175781,
            "lead_hour": 30,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.0920703411102295,
            "lead_hour": 168,
            "valid_time": "2026-12-17 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.2598564624786377,
            "lead_hour": 174,
            "valid_time": "2026-12-17 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.9980967044830322,
            "lead_hour": 168,
            "valid_time": "2026-12-17 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.184108734130859,
            "lead_hour": 30,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.5774557590484619,
            "lead_hour": 168,
            "valid_time": "2026-12-17 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.3369441032409668,
            "lead_hour": 174,
            "valid_time": "2026-12-17 06:00 UTC"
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
