window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026122900",
  "created_utc": "2026-12-29 14:35 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026122900/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026122900_with_2yr5yrARI.nc",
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
      "init": "2026122900",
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
            "value": 4.28046178817749,
            "lead_hour": 168,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.936483860015869,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.21583080291748,
            "lead_hour": 168,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 11.920815467834473,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.050958156585693,
            "lead_hour": 168,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.77064847946167,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.8578360080718994,
            "lead_hour": 168,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0154247283935547,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.18222928047180176,
            "lead_hour": 168,
            "valid_time": "2027-01-05 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.22641420364379883,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08448362350463867,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10859370231628418,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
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
      "init": "2026122900",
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
            "value": 7.139419078826904,
            "lead_hour": 12,
            "valid_time": "2026-12-29 12:00 UTC"
          },
          "box_max_peak": {
            "value": 13.664122581481934,
            "lead_hour": 12,
            "valid_time": "2026-12-29 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 10.805643081665039,
            "lead_hour": 12,
            "valid_time": "2026-12-29 12:00 UTC"
          },
          "box_max_peak": {
            "value": 51.594120025634766,
            "lead_hour": 12,
            "valid_time": "2026-12-29 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.9961059093475342,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.5923123359680176,
            "lead_hour": 12,
            "valid_time": "2026-12-29 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.2583324909210205,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3096163272857666,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.05398988723754883,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.06297826766967773,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01214146614074707,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.015795230865478516,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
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
      "init": "2026122900",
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
            "value": 6.597476959228516,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.496201515197754,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 16.482704162597656,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 19.167221069335938,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.616711616516113,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 7.5557708740234375,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.3639867305755615,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4613687992095947,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.18599629402160645,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2157747745513916,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.053238868713378906,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.06044507026672363,
            "lead_hour": 138,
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
      "init": "2026122900",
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
            "value": 3.856325387954712,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.838831424713135,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.09554386138916,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 11.58860969543457,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.739786148071289,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.899835586547852,
            "lead_hour": 156,
            "valid_time": "2027-01-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.8580386638641357,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.3563573360443115,
            "lead_hour": 156,
            "valid_time": "2027-01-04 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0539243221282959,
            "lead_hour": 156,
            "valid_time": "2027-01-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10209083557128906,
            "lead_hour": 150,
            "valid_time": "2027-01-04 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.011169910430908203,
            "lead_hour": 156,
            "valid_time": "2027-01-04 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02364516258239746,
            "lead_hour": 150,
            "valid_time": "2027-01-04 06:00 UTC"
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
      "init": "2026122900",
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
            "value": 10.689377784729004,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 10.721120834350586,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 31.08835220336914,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 31.291324615478516,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.310436248779297,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 9.314643859863281,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.7945895195007324,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9484946727752686,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.045359134674072266,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.07325410842895508,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.005358457565307617,
            "lead_hour": 144,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.012534856796264648,
            "lead_hour": 144,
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
      "init": "2026122900",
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
            "value": 36.24592971801758,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 40.796783447265625,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 92.84800720214844,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 97.0455322265625,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 67.2412109375,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 77.94013977050781,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 20.030181884765625,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 26.248777389526367,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 17.77757453918457,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 65.02596282958984,
            "lead_hour": 102,
            "valid_time": "2027-01-02 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 6.3065409660339355,
            "lead_hour": 96,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 43.615055084228516,
            "lead_hour": 102,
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
      "init": "2026122900",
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
            "value": 1.468740701675415,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.563250184059143,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.331977128982544,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.5495877265930176,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.3893604278564453,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.4528751373291016,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3400266170501709,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3590822219848633,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.014162063598632812,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02409219741821289,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.003319978713989258,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.007027387619018555,
            "lead_hour": 162,
            "valid_time": "2027-01-04 18:00 UTC"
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
      "init": "2026122900",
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
            "value": 2.332937002182007,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.122328758239746,
            "lead_hour": 12,
            "valid_time": "2026-12-29 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.12973690032959,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.568284034729004,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.563715934753418,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.7274439334869385,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.20587444305419922,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.23430585861206055,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03234148025512695,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05111098289489746,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.007134675979614258,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.013768672943115234,
            "lead_hour": 192,
            "valid_time": "2027-01-06 00:00 UTC"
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
      "init": "2026122900",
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
            "value": 2.6580588817596436,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.067939281463623,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.938875675201416,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 7.016330718994141,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8505096435546875,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.2936582565307617,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.25211572647094727,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3398597240447998,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.05300641059875488,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.08734464645385742,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01462697982788086,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0260770320892334,
            "lead_hour": 180,
            "valid_time": "2027-01-05 12:00 UTC"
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
      "init": "2026122900",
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
            "value": 31.246484756469727,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 36.010372161865234,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 95.48023986816406,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 97.74373626708984,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 63.16209411621094,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 74.77894592285156,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.188962936401367,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 15.280360221862793,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 35.53472137451172,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 70.07965087890625,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 13.631349563598633,
            "lead_hour": 36,
            "valid_time": "2026-12-30 12:00 UTC"
          },
          "box_max_peak": {
            "value": 49.979888916015625,
            "lead_hour": 36,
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
      "init": "2026122900",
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
            "value": 6.307374000549316,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 9.50264835357666,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.775453567504883,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 26.361053466796875,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.575389862060547,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.371866226196289,
            "lead_hour": 138,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.4700183868408203,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.200103759765625,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.8743941783905029,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.0054519176483154,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.24564862251281738,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7018446922302246,
            "lead_hour": 186,
            "valid_time": "2027-01-05 18:00 UTC"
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
