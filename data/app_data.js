window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026123100",
  "created_utc": "2026-12-31 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026123100/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026123100_with_2yr5yrARI.nc",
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
      "init": "2026123100",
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
            "value": 5.129371166229248,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.260180473327637,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.28579330444336,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 12.655901908874512,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.284619331359863,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.466538429260254,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.296377182006836,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.3709783554077148,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.3214538097381592,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.34888386726379395,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.16115903854370117,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1749575138092041,
            "lead_hour": 180,
            "valid_time": "2027-01-07 12:00 UTC"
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
      "init": "2026123100",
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
            "value": 2.6734092235565186,
            "lead_hour": 72,
            "valid_time": "2027-01-03 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.7663300037384033,
            "lead_hour": 72,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.334343433380127,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.001097679138184,
            "lead_hour": 72,
            "valid_time": "2027-01-03 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9245634078979492,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.417219638824463,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.1032710075378418,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.18031001091003418,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01938939094543457,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04003643989562988,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.003945827484130859,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.009191036224365234,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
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
      "init": "2026123100",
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
            "value": 10.018961906433105,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 11.026311874389648,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 28.111684799194336,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 31.98355484008789,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.123218536376953,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 10.35107421875,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.0105431079864502,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.580977439880371,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.07372498512268066,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.11025667190551758,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.014710426330566406,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.01875162124633789,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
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
      "init": "2026123100",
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
            "value": 5.734175682067871,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.929649353027344,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 14.108342170715332,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 23.311138153076172,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.489831924438477,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.512472152709961,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.0837078094482422,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.9066274166107178,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.04547238349914551,
            "lead_hour": 168,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1047670841217041,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.008738040924072266,
            "lead_hour": 168,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.016677379608154297,
            "lead_hour": 96,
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
      "init": "2026123100",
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
            "value": 14.912259101867676,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 16.317405700683594,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 50.91986846923828,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 56.37680435180664,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 13.731283187866211,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 17.38010597229004,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.5442261695861816,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9759128093719482,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.008726119995117188,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.030440092086791992,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0003159046173095703,
            "lead_hour": 96,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0018775463104248047,
            "lead_hour": 96,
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
      "init": "2026123100",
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
            "value": 53.15548324584961,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 58.11092758178711,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.56265258789062,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 99.96662902832031,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 92.52960205078125,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 97.63027954101562,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 48.897735595703125,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 60.17440414428711,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 45.143943786621094,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 95.78557586669922,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 21.01824951171875,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 84.56430053710938,
            "lead_hour": 48,
            "valid_time": "2027-01-02 00:00 UTC"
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
      "init": "2026123100",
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
            "value": 2.7627551555633545,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.6110517978668213,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.294441223144531,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.239293098449707,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.8831422328948975,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.892713785171509,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.827789306640625,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1731147766113281,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.05061626434326172,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.14369487762451172,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.014233589172363281,
            "lead_hour": 162,
            "valid_time": "2027-01-06 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.054579973220825195,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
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
      "init": "2026123100",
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
            "value": 3.8342065811157227,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.9306421279907227,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.003811836242676,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.244955062866211,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.036069869995117,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.1100571155548096,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.46892762184143066,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.47881007194519043,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08475780487060547,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.12038350105285645,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.020933151245117188,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.035256147384643555,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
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
      "init": "2026123100",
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
            "value": 3.504131317138672,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.8040003776550293,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.157020568847656,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.935201644897461,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.7541935443878174,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.0419766902923584,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.43030381202697754,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.47944188117980957,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.10075569152832031,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.13251900672912598,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.030404329299926758,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.043457746505737305,
            "lead_hour": 192,
            "valid_time": "2027-01-08 00:00 UTC"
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
      "init": "2026123100",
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
            "value": 17.518539428710938,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 26.017946243286133,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 58.36507034301758,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 82.248779296875,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 21.472692489624023,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 44.35560607910156,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8380939960479736,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 6.5812883377075195,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 9.371376037597656,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 9.371376037597656,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.110259771347046,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.6003470420837402,
            "lead_hour": 90,
            "valid_time": "2027-01-03 18:00 UTC"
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
      "init": "2026123100",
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
            "value": 24.70152473449707,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 32.88162612915039,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 73.1674575805664,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 88.05073547363281,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 39.5010871887207,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 58.83307647705078,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.115398406982422,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 16.23343849182129,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 12.987428665161133,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 24.282814025878906,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 4.856705665588379,
            "lead_hour": 156,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 10.336333274841309,
            "lead_hour": 156,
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
