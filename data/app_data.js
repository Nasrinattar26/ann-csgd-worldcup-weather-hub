window.WC_APP_DATA = {
  "title": "ANN-CSGD World Cup Weather Hub",
  "description": "Real ANN12-v4 city-level probabilistic precipitation guidance extracted from the run NetCDF.",
  "init": "2027010100",
  "created_utc": "2027-01-01 14:05 UTC",
  "mode": "real_ann12_v4",
  "is_sample_data": false,
  "source_netcdf": "/data/Nasrin/Ann_csgd_project/auto_website_lead8/runs/2027010100/ann12_v4_products/ANN12_v4_MRMS_VALIDONLY_12h_products_2027010100_with_2yr5yrARI.nc",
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
      "init": "2027010100",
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
            "value": 5.199660301208496,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.537017345428467,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.689661979675293,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 13.628828048706055,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 4.771524429321289,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 5.550509452819824,
            "lead_hour": 156,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.9775280952453613,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.325756311416626,
            "lead_hour": 156,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.20830631256103516,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2620279788970947,
            "lead_hour": 156,
            "valid_time": "2027-01-07 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.09666085243225098,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.11600255966186523,
            "lead_hour": 156,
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
      "init": "2027010100",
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
            "value": 2.643313407897949,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.056243658065796,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.654329299926758,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 6.747472286224365,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.5255272388458252,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 1.9115269184112549,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.1636028289794922,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2126932144165039,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03255009651184082,
            "lead_hour": 186,
            "valid_time": "2027-01-08 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04935860633850098,
            "lead_hour": 186,
            "valid_time": "2027-01-08 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0070035457611083984,
            "lead_hour": 186,
            "valid_time": "2027-01-08 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.01188516616821289,
            "lead_hour": 186,
            "valid_time": "2027-01-08 18:00 UTC"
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
      "init": "2027010100",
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
            "value": 13.88615894317627,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 15.790450096130371,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 42.57122802734375,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 50.793827056884766,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 15.003353118896484,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 18.09563636779785,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.607447862625122,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.8208622932434082,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.06562471389770508,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10069608688354492,
            "lead_hour": 138,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.008273124694824219,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.02728104591369629,
            "lead_hour": 138,
            "valid_time": "2027-01-06 18:00 UTC"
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
      "init": "2027010100",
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
            "value": 7.629438400268555,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.707462310791016,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 18.903362274169922,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 26.20299530029297,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 8.388435363769531,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 10.03531265258789,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.090609073638916,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 2.2671282291412354,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.1119375228881836,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.16658306121826172,
            "lead_hour": 138,
            "valid_time": "2027-01-06 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.020122528076171875,
            "lead_hour": 144,
            "valid_time": "2027-01-07 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03771185874938965,
            "lead_hour": 138,
            "valid_time": "2027-01-06 18:00 UTC"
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
      "init": "2027010100",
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
            "value": 15.076855659484863,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 15.789724349975586,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 53.90753936767578,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 57.61920928955078,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 12.20298957824707,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 13.603734970092773,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.24641156196594238,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 0.2880215644836426,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.0015497207641601562,
            "lead_hour": 78,
            "valid_time": "2027-01-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.00832676887512207,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 4.76837158203125e-05,
            "lead_hour": 78,
            "valid_time": "2027-01-04 06:00 UTC"
          },
          "box_max_peak": {
            "value": 0.0014841556549072266,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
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
      "init": "2027010100",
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
            "value": 53.46539306640625,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 58.412662506103516,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 99.69855499267578,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 99.98362731933594,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 93.59200286865234,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 98.06996154785156,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 49.852542877197266,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 61.456764221191406,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 45.950706481933594,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 96.1832504272461,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 20.85641098022461,
            "lead_hour": 24,
            "valid_time": "2027-01-02 00:00 UTC"
          },
          "box_max_peak": {
            "value": 85.3897476196289,
            "lead_hour": 24,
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
      "init": "2027010100",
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
            "value": 2.3665566444396973,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.2541849613189697,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.429774284362793,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 7.492274284362793,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 2.324962615966797,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.382885456085205,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.6128668785095215,
            "lead_hour": 156,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.9391665458679199,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.031495094299316406,
            "lead_hour": 156,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.10309815406799316,
            "lead_hour": 168,
            "valid_time": "2027-01-08 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.008153915405273438,
            "lead_hour": 156,
            "valid_time": "2027-01-07 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.03630518913269043,
            "lead_hour": 168,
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
      "init": "2027010100",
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
            "value": 3.0188772678375244,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 3.165933132171631,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 6.61778450012207,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 6.986623764038086,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.8398165702819824,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          },
          "box_max_peak": {
            "value": 1.9622087478637695,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.2369403839111328,
            "lead_hour": 186,
            "valid_time": "2027-01-08 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.23854374885559082,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.03721117973327637,
            "lead_hour": 186,
            "valid_time": "2027-01-08 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.04954338073730469,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.008195638656616211,
            "lead_hour": 186,
            "valid_time": "2027-01-08 18:00 UTC"
          },
          "box_max_peak": {
            "value": 0.012874603271484375,
            "lead_hour": 192,
            "valid_time": "2027-01-09 00:00 UTC"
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
      "init": "2027010100",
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
            "value": 2.628056049346924,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          },
          "box_max_peak": {
            "value": 2.832292318344116,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 5.855279922485352,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          },
          "box_max_peak": {
            "value": 6.227416038513184,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.811540126800537,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          },
          "box_max_peak": {
            "value": 1.912754774093628,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 0.24356842041015625,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.25409460067749023,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.05065202713012695,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.05878806114196777,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 0.013846158981323242,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
          },
          "box_max_peak": {
            "value": 0.017136335372924805,
            "lead_hour": 180,
            "valid_time": "2027-01-08 12:00 UTC"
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
      "init": "2027010100",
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
            "value": 18.666934967041016,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 28.292011260986328,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 65.50779724121094,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 88.48761749267578,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 23.286008834838867,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 51.65941619873047,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 1.4235138893127441,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 7.52996826171875,
            "lead_hour": 66,
            "valid_time": "2027-01-03 18:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 9.27247428894043,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 9.27247428894043,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 2.6233673095703125,
            "lead_hour": 72,
            "valid_time": "2027-01-04 00:00 UTC"
          },
          "box_max_peak": {
            "value": 3.2684743404388428,
            "lead_hour": 162,
            "valid_time": "2027-01-07 18:00 UTC"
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
      "init": "2027010100",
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
            "value": 25.875354766845703,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 31.363279342651367,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_0p5inch_percent",
          "product_label": "Probability > 0.5 inch",
          "units": "%",
          "nearest_peak": {
            "value": 79.30329132080078,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 89.44718170166016,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_1inch_percent",
          "product_label": "Probability > 1 inch",
          "units": "%",
          "nearest_peak": {
            "value": 43.25384521484375,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 57.79275894165039,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2inch_percent",
          "product_label": "Probability > 2 inch",
          "units": "%",
          "nearest_peak": {
            "value": 7.612186431884766,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 12.671357154846191,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_2yr12h_ari_percent",
          "product_label": "Probability > 2-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 12.920194625854492,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 20.525020599365234,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          }
        },
        {
          "product_id": "prob_gt_5yr12h_ari_percent",
          "product_label": "Probability > 5-year 12-h ARI",
          "units": "%",
          "nearest_peak": {
            "value": 4.242342948913574,
            "lead_hour": 132,
            "valid_time": "2027-01-06 12:00 UTC"
          },
          "box_max_peak": {
            "value": 7.350039482116699,
            "lead_hour": 132,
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
