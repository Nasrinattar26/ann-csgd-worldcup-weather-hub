window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026113000",
  "created_utc": "2026-11-30 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026113000/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026113000_with_2yr5yrARI.nc",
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
      "init": "2026113000",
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
            "value": 12.67734146118164,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
          },
          "box_max_peak": {
            "value": 15.232834815979004,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 32.46760559082031,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
          },
          "box_max_peak": {
            "value": 44.84565353393555,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.811073303222656,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
          },
          "box_max_peak": {
            "value": 19.94687271118164,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.326891899108887,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
          },
          "box_max_peak": {
            "value": 5.791330337524414,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.1246323585510254,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4796972274780273,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.5694568157196045,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7101356983184814,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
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
      "init": "2026113000",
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
            "value": 13.999348640441895,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 20.84928321838379,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 50.369895935058594,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 80.52947235107422,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.795995712280273,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 27.50377655029297,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.7427394390106201,
            "lead_hour": 138,
            "valid_time": "2026-12-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.885474681854248,
            "lead_hour": 132,
            "valid_time": "2026-12-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.13188719749450684,
            "lead_hour": 138,
            "valid_time": "2026-12-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.17012357711791992,
            "lead_hour": 192,
            "valid_time": "2026-12-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03522038459777832,
            "lead_hour": 192,
            "valid_time": "2026-12-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05486011505126953,
            "lead_hour": 192,
            "valid_time": "2026-12-08 00:00 UTC"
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
      "init": "2026113000",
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
            "value": 9.582565307617188,
            "lead_hour": 90,
            "valid_time": "2026-12-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 12.971158981323242,
            "lead_hour": 96,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 25.97922706604004,
            "lead_hour": 90,
            "valid_time": "2026-12-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 35.367740631103516,
            "lead_hour": 96,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.873956680297852,
            "lead_hour": 96,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 15.690308570861816,
            "lead_hour": 96,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.842045783996582,
            "lead_hour": 96,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.367888927459717,
            "lead_hour": 96,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.31853318214416504,
            "lead_hour": 156,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3811299800872803,
            "lead_hour": 96,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.11589527130126953,
            "lead_hour": 156,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.12819766998291016,
            "lead_hour": 156,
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
      "init": "2026113000",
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
            "value": 12.457507133483887,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 14.667571067810059,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 31.82265853881836,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 38.13042449951172,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.449440002441406,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 18.95914077758789,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.226315021514893,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 5.1888227462768555,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.24898648262023926,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.4371762275695801,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.04601478576660156,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.09399652481079102,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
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
      "init": "2026113000",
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
            "value": 8.172926902770996,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 9.432865142822266,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 21.832019805908203,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 26.410436630249023,
            "lead_hour": 102,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.351583480834961,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.397811889648438,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.2071609497070312,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.5571832656860352,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.16734004020690918,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.23574233055114746,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03784298896789551,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.06662607192993164,
            "lead_hour": 162,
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
      "init": "2026113000",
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
            "value": 43.80820083618164,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 54.445533752441406,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 97.994140625,
            "lead_hour": 54,
            "valid_time": "2026-12-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 99.79828643798828,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 81.23291015625,
            "lead_hour": 54,
            "valid_time": "2026-12-02 06:00 UTC"
          },
          "box_max_peak": {
            "value": 94.70356750488281,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 32.206058502197266,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 52.02033615112305,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 29.370969772338867,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 70.37095642089844,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 12.972664833068848,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 48.3426628112793,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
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
      "init": "2026113000",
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
            "value": 6.993619441986084,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 9.458663940429688,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 17.850828170776367,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 25.53814697265625,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.169027328491211,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 10.007530212402344,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9935319423675537,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.490013837814331,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01989603042602539,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.21734833717346191,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0031828880310058594,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.06427764892578125,
            "lead_hour": 48,
            "valid_time": "2026-12-02 00:00 UTC"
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
      "init": "2026113000",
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
            "value": 15.60204792022705,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 19.36050033569336,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 61.235626220703125,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 76.67671966552734,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.545225143432617,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          },
          "box_max_peak": {
            "value": 21.795452117919922,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9173929691314697,
            "lead_hour": 132,
            "valid_time": "2026-12-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9483397006988525,
            "lead_hour": 132,
            "valid_time": "2026-12-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.17505884170532227,
            "lead_hour": 192,
            "valid_time": "2026-12-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.23368000984191895,
            "lead_hour": 186,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.05412101745605469,
            "lead_hour": 192,
            "valid_time": "2026-12-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.07697939872741699,
            "lead_hour": 186,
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
      "init": "2026113000",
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
            "value": 16.851224899291992,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 20.329639434814453,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 70.28160095214844,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 80.01612091064453,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.136120796203613,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 25.22765350341797,
            "lead_hour": 18,
            "valid_time": "2026-11-30 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.0138750076293945,
            "lead_hour": 186,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1292040348052979,
            "lead_hour": 186,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.29596686363220215,
            "lead_hour": 186,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.38622617721557617,
            "lead_hour": 186,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.10739564895629883,
            "lead_hour": 186,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.14687180519104004,
            "lead_hour": 186,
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
      "init": "2026113000",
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
            "value": 4.467528820037842,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.399132251739502,
            "lead_hour": 12,
            "valid_time": "2026-11-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.239463806152344,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 12.737953186035156,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.708923816680908,
            "lead_hour": 120,
            "valid_time": "2026-12-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.693084716796875,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.4339635372161865,
            "lead_hour": 168,
            "valid_time": "2026-12-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.8372962474822998,
            "lead_hour": 162,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.3684630393981934,
            "lead_hour": 168,
            "valid_time": "2026-12-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.6281366348266602,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.6177842617034912,
            "lead_hour": 168,
            "valid_time": "2026-12-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.85793137550354,
            "lead_hour": 126,
            "valid_time": "2026-12-05 06:00 UTC"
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
      "init": "2026113000",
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
            "value": 18.86971664428711,
            "lead_hour": 30,
            "valid_time": "2026-12-01 06:00 UTC"
          },
          "box_max_peak": {
            "value": 26.087919235229492,
            "lead_hour": 24,
            "valid_time": "2026-12-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 73.9044418334961,
            "lead_hour": 30,
            "valid_time": "2026-12-01 06:00 UTC"
          },
          "box_max_peak": {
            "value": 92.28632354736328,
            "lead_hour": 24,
            "valid_time": "2026-12-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 20.611900329589844,
            "lead_hour": 30,
            "valid_time": "2026-12-01 06:00 UTC"
          },
          "box_max_peak": {
            "value": 47.3471565246582,
            "lead_hour": 24,
            "valid_time": "2026-12-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.33575892448425293,
            "lead_hour": 30,
            "valid_time": "2026-12-01 06:00 UTC"
          },
          "box_max_peak": {
            "value": 2.4110376834869385,
            "lead_hour": 24,
            "valid_time": "2026-12-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.2006163597106934,
            "lead_hour": 30,
            "valid_time": "2026-12-01 06:00 UTC"
          },
          "box_max_peak": {
            "value": 6.435298919677734,
            "lead_hour": 24,
            "valid_time": "2026-12-01 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08150935173034668,
            "lead_hour": 30,
            "valid_time": "2026-12-01 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.783228874206543,
            "lead_hour": 24,
            "valid_time": "2026-12-01 00:00 UTC"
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
