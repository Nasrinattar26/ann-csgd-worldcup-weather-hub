window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026121700",
  "created_utc": "2026-12-17 14:35 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026121700/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026121700_with_2yr5yrARI.nc",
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
      "init": "2026121700",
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
            "value": 19.336456298828125,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 21.73775291442871,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 45.20148468017578,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 51.99099349975586,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 26.281291961669922,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 30.360925674438477,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.770000457763672,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 11.557632446289062,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.4699738025665283,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 4.121768474578857,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.0548880100250244,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.4899423122406006,
            "lead_hour": 180,
            "valid_time": "2026-12-24 12:00 UTC"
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
      "init": "2026121700",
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
            "value": 12.213443756103516,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 12.958948135375977,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 32.6482048034668,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 35.20600128173828,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 14.659595489501953,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 15.749549865722656,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.3269405364990234,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.6597728729248047,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.0271191596984863,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.2890338897705078,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.32964348793029785,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.44292211532592773,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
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
      "init": "2026121700",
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
            "value": 2.340723752975464,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 3.9435815811157227,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.380213260650635,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 9.260046005249023,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.076345682144165,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 4.001277923583984,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.43264031410217285,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0101854801177979,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.06369948387145996,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.1715540885925293,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.019490718841552734,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.055092573165893555,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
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
      "init": "2026121700",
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
            "value": 6.913061141967773,
            "lead_hour": 120,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 11.801102638244629,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 16.96355438232422,
            "lead_hour": 120,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 29.382492065429688,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.435732841491699,
            "lead_hour": 120,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 14.56281566619873,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8342196941375732,
            "lead_hour": 120,
            "valid_time": "2026-12-22 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.251205921173096,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.14096498489379883,
            "lead_hour": 162,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.23838281631469727,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03349184989929199,
            "lead_hour": 162,
            "valid_time": "2026-12-23 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.051850080490112305,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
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
      "init": "2026121700",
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
            "value": 3.322253465652466,
            "lead_hour": 150,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.692002534866333,
            "lead_hour": 150,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.280147075653076,
            "lead_hour": 150,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 8.411991119384766,
            "lead_hour": 150,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.9413650035858154,
            "lead_hour": 150,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 2.4670958518981934,
            "lead_hour": 150,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.18928050994873047,
            "lead_hour": 150,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3130614757537842,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.01792311668395996,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03295540809631348,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.003129243850708008,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.007534027099609375,
            "lead_hour": 156,
            "valid_time": "2026-12-23 12:00 UTC"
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
      "init": "2026121700",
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
            "value": 1.2062525749206543,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.705917477607727,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8097102642059326,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.851104736328125,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.2818882465362549,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5019724369049072,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.010281801223754883,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02276897430419922,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.007957220077514648,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.09140968322753906,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.001049041748046875,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.022351741790771484,
            "lead_hour": 114,
            "valid_time": "2026-12-21 18:00 UTC"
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
      "init": "2026121700",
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
            "value": 22.785789489746094,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 24.029151916503906,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 61.549522399902344,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 66.02152252197266,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 33.9536018371582,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 36.79887771606445,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.369552612304688,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.76158332824707,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.24068355560302734,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.7042109966278076,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03889203071594238,
            "lead_hour": 30,
            "valid_time": "2026-12-18 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.21054744720458984,
            "lead_hour": 24,
            "valid_time": "2026-12-18 00:00 UTC"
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
      "init": "2026121700",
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
            "value": 10.890626907348633,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 13.197660446166992,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 29.172504425048828,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 34.68968200683594,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.396860122680664,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 16.475683212280273,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.6103734970092773,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.176592826843262,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.59775710105896,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.5037059783935547,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.17563104629516602,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.5889177322387695,
            "lead_hour": 186,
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
      "init": "2026121700",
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
            "value": 10.41983413696289,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 14.303616523742676,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 26.85601043701172,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 37.36420440673828,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.196552276611328,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 18.35031509399414,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.9929757118225098,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.908209800720215,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.9756088256835938,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.9533336162567139,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.383758544921875,
            "lead_hour": 186,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.8588016033172607,
            "lead_hour": 186,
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
      "init": "2026121700",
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
            "value": 4.911482810974121,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 6.251889228820801,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 11.112266540527344,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 15.301042556762695,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.5507211685180664,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 3.7813305854797363,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.16871094703674316,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.27254819869995117,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.9496629238128662,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9496629238128662,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.28888583183288574,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.3222048282623291,
            "lead_hour": 102,
            "valid_time": "2026-12-21 06:00 UTC"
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
      "init": "2026121700",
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
            "value": 9.630533218383789,
            "lead_hour": 36,
            "valid_time": "2026-12-18 12:00 UTC"
          },
          "box_max_peak": {
            "value": 22.668886184692383,
            "lead_hour": 42,
            "valid_time": "2026-12-18 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 25.752460479736328,
            "lead_hour": 36,
            "valid_time": "2026-12-18 12:00 UTC"
          },
          "box_max_peak": {
            "value": 83.37785339355469,
            "lead_hour": 42,
            "valid_time": "2026-12-18 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.43752384185791,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 34.53821563720703,
            "lead_hour": 42,
            "valid_time": "2026-12-18 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.4236936569213867,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.5509188175201416,
            "lead_hour": 42,
            "valid_time": "2026-12-18 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.804978609085083,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 4.131126403808594,
            "lead_hour": 42,
            "valid_time": "2026-12-18 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.21649599075317383,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9136676788330078,
            "lead_hour": 192,
            "valid_time": "2026-12-25 00:00 UTC"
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
