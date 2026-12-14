window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026121400",
  "created_utc": "2026-12-14 14:35 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026121400/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026121400_with_2yr5yrARI.nc",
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
      "init": "2026121400",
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
            "value": 10.984521865844727,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 15.457340240478516,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 33.10719299316406,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 54.14023971557617,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.259644985198975,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          },
          "box_max_peak": {
            "value": 14.204573631286621,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.854647159576416,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9092450141906738,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1878976821899414,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1878976821899414,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0886678695678711,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0886678695678711,
            "lead_hour": 156,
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
      "init": "2026121400",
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
            "value": 18.249000549316406,
            "lead_hour": 36,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 21.561552047729492,
            "lead_hour": 36,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 76.58794403076172,
            "lead_hour": 36,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 85.11309814453125,
            "lead_hour": 36,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.661043167114258,
            "lead_hour": 36,
            "valid_time": "2026-12-15 12:00 UTC"
          },
          "box_max_peak": {
            "value": 29.782611846923828,
            "lead_hour": 36,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.15502572059631348,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6524801254272461,
            "lead_hour": 36,
            "valid_time": "2026-12-15 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.02784132957458496,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03911256790161133,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.005400180816650391,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.009036064147949219,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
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
      "init": "2026121400",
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
            "value": 1.4204432964324951,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.338437795639038,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.937471866607666,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.530930519104004,
            "lead_hour": 12,
            "valid_time": "2026-12-14 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.8204519748687744,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4707446098327637,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.10101795196533203,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2782106399536133,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.009113550186157227,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03800392150878906,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0020384788513183594,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.010448694229125977,
            "lead_hour": 156,
            "valid_time": "2026-12-20 12:00 UTC"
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
      "init": "2026121400",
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
            "value": 9.245942115783691,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 11.08417797088623,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 22.93805503845215,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 27.25917625427246,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.754728317260742,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 13.555044174194336,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.92055606842041,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.043787956237793,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.18527507781982422,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.24549365043640137,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03734230995178223,
            "lead_hour": 132,
            "valid_time": "2026-12-19 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05759596824645996,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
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
      "init": "2026121400",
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
            "value": 0.9390479326248169,
            "lead_hour": 120,
            "valid_time": "2026-12-19 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.0887186527252197,
            "lead_hour": 18,
            "valid_time": "2026-12-14 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.318514347076416,
            "lead_hour": 120,
            "valid_time": "2026-12-19 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.294844388961792,
            "lead_hour": 120,
            "valid_time": "2026-12-19 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.19238591194152832,
            "lead_hour": 120,
            "valid_time": "2026-12-19 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.42533278465270996,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.007092952728271484,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.023865699768066406,
            "lead_hour": 132,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00019669532775878906,
            "lead_hour": 126,
            "valid_time": "2026-12-19 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0011861324310302734,
            "lead_hour": 132,
            "valid_time": "2026-12-19 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.1920928955078125e-05,
            "lead_hour": 120,
            "valid_time": "2026-12-19 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00014901161193847656,
            "lead_hour": 132,
            "valid_time": "2026-12-19 12:00 UTC"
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
      "init": "2026121400",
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
            "value": 0.6756053566932678,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.8832966089248657,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.2491941452026367,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.7612278461456299,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.2945542335510254,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.47392845153808594,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.024765729904174805,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05104541778564453,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.020503997802734375,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.18145442008972168,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.004655122756958008,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0662088394165039,
            "lead_hour": 192,
            "valid_time": "2026-12-22 00:00 UTC"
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
      "init": "2026121400",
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
            "value": 29.462583541870117,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 32.929161071777344,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 73.8941650390625,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 81.83407592773438,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 46.639251708984375,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 54.6162109375,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.785861015319824,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          },
          "box_max_peak": {
            "value": 18.740129470825195,
            "lead_hour": 54,
            "valid_time": "2026-12-16 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.8834004402160645,
            "lead_hour": 60,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.641594409942627,
            "lead_hour": 48,
            "valid_time": "2026-12-16 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.23340582847595215,
            "lead_hour": 60,
            "valid_time": "2026-12-16 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9151279926300049,
            "lead_hour": 48,
            "valid_time": "2026-12-16 00:00 UTC"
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
      "init": "2026121400",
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
            "value": 12.856317520141602,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 13.594437599182129,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 45.27406692504883,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 50.374603271484375,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.3256351947784424,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.27926778793335,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.1371443271636963,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2149343490600586,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.018537044525146484,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03191828727722168,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.003606081008911133,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.007283687591552734,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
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
      "init": "2026121400",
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
            "value": 11.404787063598633,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 12.531916618347168,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 35.187255859375,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 42.6129150390625,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8475890159606934,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.86812686920166,
            "lead_hour": 30,
            "valid_time": "2026-12-15 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.08658766746520996,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2124488353729248,
            "lead_hour": 162,
            "valid_time": "2026-12-20 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.014758110046386719,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04500150680541992,
            "lead_hour": 162,
            "valid_time": "2026-12-20 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.003421306610107422,
            "lead_hour": 168,
            "valid_time": "2026-12-21 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.012946128845214844,
            "lead_hour": 162,
            "valid_time": "2026-12-20 18:00 UTC"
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
      "init": "2026121400",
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
            "value": 4.922912120819092,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 5.361952304840088,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.938506126403809,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 13.082122802734375,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.6403350830078125,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 5.201631546020508,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9303033351898193,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0821104049682617,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.550715208053589,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.243619203567505,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.268380880355835,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.027308940887451,
            "lead_hour": 186,
            "valid_time": "2026-12-21 18:00 UTC"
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
      "init": "2026121400",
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
            "value": 21.375471115112305,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 35.788028717041016,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 67.65727996826172,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 93.11814880371094,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 31.611841201782227,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 67.04155731201172,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.616350173950195,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 19.001270294189453,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 8.15478515625,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 28.635156631469727,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.4843335151672363,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
          },
          "box_max_peak": {
            "value": 11.888212203979492,
            "lead_hour": 138,
            "valid_time": "2026-12-19 18:00 UTC"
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
