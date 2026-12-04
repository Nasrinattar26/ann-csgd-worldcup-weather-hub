window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026120400",
  "created_utc": "2026-12-04 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026120400/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026120400_with_2yr5yrARI.nc",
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
      "init": "2026120400",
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
            "value": 17.622709274291992,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          },
          "box_max_peak": {
            "value": 20.824644088745117,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.76920700073242,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          },
          "box_max_peak": {
            "value": 54.073463439941406,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 23.766761779785156,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          },
          "box_max_peak": {
            "value": 29.798954010009766,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.106690406799316,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.189563751220703,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.6238322257995605,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.940797805786133,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.481395959854126,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.653832197189331,
            "lead_hour": 144,
            "valid_time": "2026-12-10 00:00 UTC"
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
      "init": "2026120400",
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
            "value": 13.149142265319824,
            "lead_hour": 90,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 14.028874397277832,
            "lead_hour": 90,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 43.36977005004883,
            "lead_hour": 90,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 47.628360748291016,
            "lead_hour": 90,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.55224609375,
            "lead_hour": 90,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 11.105412483215332,
            "lead_hour": 90,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9147882461547852,
            "lead_hour": 168,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0192573070526123,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.22584199905395508,
            "lead_hour": 168,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.27921199798583984,
            "lead_hour": 168,
            "valid_time": "2026-12-11 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.059103965759277344,
            "lead_hour": 168,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.07415413856506348,
            "lead_hour": 168,
            "valid_time": "2026-12-11 00:00 UTC"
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
      "init": "2026120400",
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
            "value": 18.9442195892334,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          },
          "box_max_peak": {
            "value": 20.72924041748047,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 59.43613815307617,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          },
          "box_max_peak": {
            "value": 66.38982391357422,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 25.868803024291992,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          },
          "box_max_peak": {
            "value": 29.986936569213867,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.6596477031707764,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.239350318908691,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.21041631698608398,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.26477575302124023,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03387928009033203,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04839301109313965,
            "lead_hour": 54,
            "valid_time": "2026-12-06 06:00 UTC"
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
      "init": "2026120400",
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
            "value": 11.774930000305176,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 14.361223220825195,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 32.276611328125,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 41.29084396362305,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 13.442683219909668,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 17.402660369873047,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.573651075363159,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.0807793140411377,
            "lead_hour": 66,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0879049301147461,
            "lead_hour": 138,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.14336109161376953,
            "lead_hour": 138,
            "valid_time": "2026-12-09 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.019049644470214844,
            "lead_hour": 138,
            "valid_time": "2026-12-09 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03593564033508301,
            "lead_hour": 138,
            "valid_time": "2026-12-09 18:00 UTC"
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
      "init": "2026120400",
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
            "value": 28.78331756591797,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 31.060260772705078,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 91.7427978515625,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 95.10724639892578,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 54.56923294067383,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 62.294578552246094,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.546682357788086,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 8.445334434509277,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.2280890941619873,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3151893615722656,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.012278556823730469,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02288222312927246,
            "lead_hour": 60,
            "valid_time": "2026-12-06 12:00 UTC"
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
      "init": "2026120400",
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
            "value": 0.3359762728214264,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0873881578445435,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.05143880844116211,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5267024040222168,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.0005662441253662109,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.01703500747680664,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.0,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.384185791015625e-05,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0020563602447509766,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00013709068298339844,
            "lead_hour": 12,
            "valid_time": "2026-12-04 12:00 UTC"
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
      "init": "2026120400",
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
            "value": 1.1776262521743774,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          },
          "box_max_peak": {
            "value": 1.2937477827072144,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.641630172729492,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          },
          "box_max_peak": {
            "value": 2.917391061782837,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9989917278289795,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1318385601043701,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.2044379711151123,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2425670623779297,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.005400180816650391,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.013971328735351562,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0010192394256591797,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0033140182495117188,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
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
      "init": "2026120400",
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
            "value": 13.020291328430176,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 14.994815826416016,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.01354217529297,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 50.50779724121094,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.37503433227539,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 14.452224731445312,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.721198320388794,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.90140700340271,
            "lead_hour": 156,
            "valid_time": "2026-12-10 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.12671947479248047,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.18616914749145508,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.030308961868286133,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05297064781188965,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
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
      "init": "2026120400",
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
            "value": 13.764119148254395,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 16.353899002075195,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 45.18604278564453,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 55.23329544067383,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.922395706176758,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 18.059707641601562,
            "lead_hour": 84,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.7879674434661865,
            "lead_hour": 156,
            "valid_time": "2026-12-10 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.240241527557373,
            "lead_hour": 156,
            "valid_time": "2026-12-10 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.17688870429992676,
            "lead_hour": 156,
            "valid_time": "2026-12-10 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3299891948699951,
            "lead_hour": 156,
            "valid_time": "2026-12-10 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.051015615463256836,
            "lead_hour": 156,
            "valid_time": "2026-12-10 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.11316537857055664,
            "lead_hour": 156,
            "valid_time": "2026-12-10 12:00 UTC"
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
      "init": "2026120400",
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
            "value": 1.7501134872436523,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.1523501873016357,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.676360845565796,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
          },
          "box_max_peak": {
            "value": 4.707705974578857,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.0329008102416992,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.424473524093628,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.11782646179199219,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.18565654754638672,
            "lead_hour": 174,
            "valid_time": "2026-12-11 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.4610598087310791,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6734967231750488,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.17930865287780762,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3588378429412842,
            "lead_hour": 180,
            "valid_time": "2026-12-11 12:00 UTC"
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
      "init": "2026120400",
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
            "value": 17.699722290039062,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 23.508567810058594,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 53.074729919433594,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 71.09864044189453,
            "lead_hour": 132,
            "valid_time": "2026-12-09 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 23.59234046936035,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 36.500823974609375,
            "lead_hour": 132,
            "valid_time": "2026-12-09 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.013842582702637,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.96818733215332,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 6.655245780944824,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 12.42505931854248,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.3367702960968018,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.924023151397705,
            "lead_hour": 162,
            "valid_time": "2026-12-10 18:00 UTC"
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
