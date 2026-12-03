window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026120300",
  "created_utc": "2026-12-03 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026120300/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026120300_with_2yr5yrARI.nc",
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
      "init": "2026120300",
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
            "value": 13.797322273254395,
            "lead_hour": 42,
            "valid_time": "2026-12-04 18:00 UTC"
          },
          "box_max_peak": {
            "value": 21.070632934570312,
            "lead_hour": 42,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 41.262977600097656,
            "lead_hour": 42,
            "valid_time": "2026-12-04 18:00 UTC"
          },
          "box_max_peak": {
            "value": 68.0049057006836,
            "lead_hour": 42,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.404147148132324,
            "lead_hour": 42,
            "valid_time": "2026-12-04 18:00 UTC"
          },
          "box_max_peak": {
            "value": 30.764686584472656,
            "lead_hour": 42,
            "valid_time": "2026-12-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.614168167114258,
            "lead_hour": 180,
            "valid_time": "2026-12-10 12:00 UTC"
          },
          "box_max_peak": {
            "value": 6.409752368927002,
            "lead_hour": 102,
            "valid_time": "2026-12-07 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.5910923480987549,
            "lead_hour": 180,
            "valid_time": "2026-12-10 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.794511079788208,
            "lead_hour": 180,
            "valid_time": "2026-12-10 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.9391725063323975,
            "lead_hour": 180,
            "valid_time": "2026-12-10 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0438501834869385,
            "lead_hour": 180,
            "valid_time": "2026-12-10 12:00 UTC"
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
      "init": "2026120300",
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
            "value": 13.53170108795166,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 14.225601196289062,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 43.2251091003418,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 46.25023651123047,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.493300437927246,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 13.687747955322266,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.7598996162414551,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9875595569610596,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08843541145324707,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1149594783782959,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.023192167282104492,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03426074981689453,
            "lead_hour": 192,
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
      "init": "2026120300",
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
            "value": 15.255435943603516,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 17.49940299987793,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 43.455142974853516,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 56.002742767333984,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 19.317214965820312,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 23.210912704467773,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.7829816341400146,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.9952218532562256,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.39646029472351074,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.450897216796875,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0905454158782959,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10732412338256836,
            "lead_hour": 84,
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
      "init": "2026120300",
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
            "value": 11.213175773620605,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 14.06584358215332,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 32.51800537109375,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 44.074501037597656,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.844487190246582,
            "lead_hour": 90,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 15.496939659118652,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.52687931060791,
            "lead_hour": 90,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.146415948867798,
            "lead_hour": 90,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.10765194892883301,
            "lead_hour": 90,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.16421079635620117,
            "lead_hour": 90,
            "valid_time": "2026-12-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.016504526138305664,
            "lead_hour": 90,
            "valid_time": "2026-12-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03559589385986328,
            "lead_hour": 162,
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
      "init": "2026120300",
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
            "value": 23.68926239013672,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 27.676876068115234,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 75.73543548583984,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 85.69389343261719,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 37.71388626098633,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 49.102054595947266,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.3620100021362305,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 7.865113258361816,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.37357211112976074,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5803167819976807,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0413358211517334,
            "lead_hour": 84,
            "valid_time": "2026-12-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.07631182670593262,
            "lead_hour": 84,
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
      "init": "2026120300",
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
            "value": 1.6899394989013672,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 2.115661144256592,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.2078344821929932,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 1.7218589782714844,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.05535483360290527,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.08464455604553223,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.0001609325408935547,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0004470348358154297,
            "lead_hour": 36,
            "valid_time": "2026-12-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00010132789611816406,
            "lead_hour": 30,
            "valid_time": "2026-12-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.011909008026123047,
            "lead_hour": 36,
            "valid_time": "2026-12-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 5.9604644775390625e-06,
            "lead_hour": 36,
            "valid_time": "2026-12-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.001341104507446289,
            "lead_hour": 36,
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
      "init": "2026120300",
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
            "value": 1.6267626285552979,
            "lead_hour": 18,
            "valid_time": "2026-12-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.8139052391052246,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.000718355178833,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.71768856048584,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.2000441551208496,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.3109385967254639,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.27214884757995605,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2978086471557617,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00934600830078125,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.023126602172851562,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.001996755599975586,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.008082389831542969,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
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
      "init": "2026120300",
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
            "value": 13.5585298538208,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 15.10617733001709,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.29216766357422,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 47.98467254638672,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 13.56344223022461,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 16.755849838256836,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.129847764968872,
            "lead_hour": 114,
            "valid_time": "2026-12-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.7245233058929443,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.15894174575805664,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2492845058441162,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.04725456237792969,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0826716423034668,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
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
      "init": "2026120300",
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
            "value": 14.768574714660645,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 18.386018753051758,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 45.34572982788086,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 58.155174255371094,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 16.895198822021484,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 24.46279525756836,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.012169361114502,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.212285041809082,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.3091156482696533,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.6569921970367432,
            "lead_hour": 108,
            "valid_time": "2026-12-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.11453628540039062,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.18687844276428223,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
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
      "init": "2026120300",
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
            "value": 3.6826212406158447,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.13877010345459,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.6563515663146973,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 7.569008827209473,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.14480948448181152,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.43442249298095703,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.0010073184967041016,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03160834312438965,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.014579296112060547,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05778074264526367,
            "lead_hour": 24,
            "valid_time": "2026-12-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0021517276763916016,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.012630224227905273,
            "lead_hour": 192,
            "valid_time": "2026-12-11 00:00 UTC"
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
      "init": "2026120300",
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
            "value": 14.98594856262207,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 19.936737060546875,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.54581832885742,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 56.133628845214844,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 18.837636947631836,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 28.433006286621094,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.696984052658081,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 6.667518615722656,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 5.822563171386719,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 10.06277847290039,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.287113666534424,
            "lead_hour": 186,
            "valid_time": "2026-12-10 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.343313217163086,
            "lead_hour": 186,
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
