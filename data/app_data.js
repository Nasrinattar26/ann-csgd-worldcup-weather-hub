window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2026122200",
  "created_utc": "2026-12-22 14:35 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2026122200/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2026122200_with_2yr5yrARI.nc",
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
      "init": "2026122200",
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
            "value": 30.071298599243164,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 32.041439056396484,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 90.6949234008789,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 94.19657135009766,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 56.506134033203125,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 62.99833679199219,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 9.501141548156738,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 11.153191566467285,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.690615177154541,
            "lead_hour": 48,
            "valid_time": "2026-12-24 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.0580897331237793,
            "lead_hour": 54,
            "valid_time": "2026-12-24 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.19263029098510742,
            "lead_hour": 54,
            "valid_time": "2026-12-24 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2763330936431885,
            "lead_hour": 54,
            "valid_time": "2026-12-24 06:00 UTC"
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
      "init": "2026122200",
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
            "value": 51.91848373413086,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 53.50163650512695,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.95059967041016,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 99.98725128173828,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 96.4826431274414,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 97.96936798095703,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 48.28460693359375,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 52.436805725097656,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 12.609213829040527,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 18.411027908325195,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.0455539226531982,
            "lead_hour": 78,
            "valid_time": "2026-12-25 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.070746898651123,
            "lead_hour": 72,
            "valid_time": "2026-12-25 00:00 UTC"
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
      "init": "2026122200",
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
            "value": 3.382071018218994,
            "lead_hour": 30,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 4.878816604614258,
            "lead_hour": 30,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.470919609069824,
            "lead_hour": 30,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 9.209853172302246,
            "lead_hour": 30,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.671929121017456,
            "lead_hour": 30,
            "valid_time": "2026-12-23 06:00 UTC"
          },
          "box_max_peak": {
            "value": 1.1794865131378174,
            "lead_hour": 30,
            "valid_time": "2026-12-23 06:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.054001808166503906,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.09046196937561035,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.003826618194580078,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.008749961853027344,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0007331371307373047,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0019073486328125,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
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
      "init": "2026122200",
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
            "value": 5.81707239151001,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 7.217016696929932,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 13.671731948852539,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 18.21446990966797,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.0941665172576904,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 4.254913330078125,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.18879175186157227,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2550959587097168,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0014543533325195312,
            "lead_hour": 168,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.006389617919921875,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.00013709068298339844,
            "lead_hour": 168,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0009357929229736328,
            "lead_hour": 192,
            "valid_time": "2026-12-30 00:00 UTC"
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
      "init": "2026122200",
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
            "value": 19.979534149169922,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 21.242536544799805,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 79.88650512695312,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 84.09126281738281,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 23.545413970947266,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 28.201257705688477,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.3106057643890381,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.45313239097595215,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0005483627319335938,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0015556812286376953,
            "lead_hour": 36,
            "valid_time": "2026-12-23 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 4.172325134277344e-05,
            "lead_hour": 168,
            "valid_time": "2026-12-29 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00019073486328125,
            "lead_hour": 162,
            "valid_time": "2026-12-28 18:00 UTC"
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
      "init": "2026122200",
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
            "value": 8.138667106628418,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.138667106628418,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 20.68772315979004,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          },
          "box_max_peak": {
            "value": 20.68772315979004,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.66655158996582,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          },
          "box_max_peak": {
            "value": 8.66655158996582,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8883049488067627,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.8883049488067627,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.6800642013549805,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.3680009841918945,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.6691336631774902,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
          },
          "box_max_peak": {
            "value": 2.316814661026001,
            "lead_hour": 186,
            "valid_time": "2026-12-29 18:00 UTC"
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
      "init": "2026122200",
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
            "value": 7.587252616882324,
            "lead_hour": 24,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.392571449279785,
            "lead_hour": 24,
            "valid_time": "2026-12-23 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 19.583744049072266,
            "lead_hour": 24,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 21.679597854614258,
            "lead_hour": 24,
            "valid_time": "2026-12-23 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.166009902954102,
            "lead_hour": 24,
            "valid_time": "2026-12-23 00:00 UTC"
          },
          "box_max_peak": {
            "value": 8.917510986328125,
            "lead_hour": 72,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.6797065734863281,
            "lead_hour": 120,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.041381597518921,
            "lead_hour": 72,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.08345246315002441,
            "lead_hour": 120,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.20270347595214844,
            "lead_hour": 114,
            "valid_time": "2026-12-26 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.02092123031616211,
            "lead_hour": 120,
            "valid_time": "2026-12-27 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.07031559944152832,
            "lead_hour": 114,
            "valid_time": "2026-12-26 18:00 UTC"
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
      "init": "2026122200",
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
            "value": 52.09959411621094,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 55.75952911376953,
            "lead_hour": 72,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.95510864257812,
            "lead_hour": 72,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 99.99162292480469,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 96.25384521484375,
            "lead_hour": 72,
            "valid_time": "2026-12-25 00:00 UTC"
          },
          "box_max_peak": {
            "value": 98.45372772216797,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 48.12282943725586,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 56.51689910888672,
            "lead_hour": 72,
            "valid_time": "2026-12-25 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 10.61056900024414,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 16.731346130371094,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.8863141536712646,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.2712221145629883,
            "lead_hour": 66,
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
      "init": "2026122200",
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
            "value": 49.01621627807617,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 54.73843765258789,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.93264770507812,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 99.97518920898438,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 95.4074478149414,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 97.6214370727539,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 41.416473388671875,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 54.81430435180664,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 8.417045593261719,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 17.454761505126953,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 1.3731122016906738,
            "lead_hour": 66,
            "valid_time": "2026-12-24 18:00 UTC"
          },
          "box_max_peak": {
            "value": 4.196161270141602,
            "lead_hour": 66,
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
      "init": "2026122200",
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
            "value": 14.758151054382324,
            "lead_hour": 108,
            "valid_time": "2026-12-26 12:00 UTC"
          },
          "box_max_peak": {
            "value": 17.23479461669922,
            "lead_hour": 84,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 45.04940414428711,
            "lead_hour": 108,
            "valid_time": "2026-12-26 12:00 UTC"
          },
          "box_max_peak": {
            "value": 56.46742630004883,
            "lead_hour": 84,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 17.110002517700195,
            "lead_hour": 108,
            "valid_time": "2026-12-26 12:00 UTC"
          },
          "box_max_peak": {
            "value": 21.152759552001953,
            "lead_hour": 84,
            "valid_time": "2026-12-25 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 3.9667725563049316,
            "lead_hour": 174,
            "valid_time": "2026-12-29 06:00 UTC"
          },
          "box_max_peak": {
            "value": 5.187427997589111,
            "lead_hour": 180,
            "valid_time": "2026-12-29 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 9.88004207611084,
            "lead_hour": 174,
            "valid_time": "2026-12-29 06:00 UTC"
          },
          "box_max_peak": {
            "value": 11.889338493347168,
            "lead_hour": 120,
            "valid_time": "2026-12-27 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 5.27169132232666,
            "lead_hour": 174,
            "valid_time": "2026-12-29 06:00 UTC"
          },
          "box_max_peak": {
            "value": 6.575477123260498,
            "lead_hour": 120,
            "valid_time": "2026-12-27 00:00 UTC"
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
      "init": "2026122200",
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
            "value": 20.435564041137695,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 26.579090118408203,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 73.8695068359375,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 87.59657287597656,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 27.705461502075195,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 47.26155471801758,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.461625099182129,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 5.120152473449707,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 3.597128391265869,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 10.392051696777344,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.5396664142608643,
            "lead_hour": 60,
            "valid_time": "2026-12-24 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.3033618927001953,
            "lead_hour": 60,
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
