var APP_DATA = {
  "scenes": [
    {
      "id": "0-facade",
      "name": "Façade et parking",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.5315264186250244,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": -1.5315264186250244,
          "pitch": 0.31415926535897926,
          "rotation": 0,
          "target": "1-accueil"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-accueil",
      "name": "Accueil et entrée",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.9634954084936207,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.3351768777756623,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "0-facade"
        },
        {
          "yaw": -2.788163480060941,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "2-espace-coiffure"
        },
        {
          "yaw": -1.4922565104551517,
          "pitch": 0.27488935718910695,
          "rotation": 0,
          "target": "3-bacs-attente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-espace-coiffure",
      "name": "Espace coiffure",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -1.9634954084936207,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.256637061435917,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "1-accueil"
        },
        {
          "yaw": -1.6100662349647687,
          "pitch": 0.31415926535897926,
          "rotation": 0,
          "target": "3-bacs-attente"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-bacs-attente",
      "name": "Bacs et espace d'attente",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.39269908169872414,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.5707963267948966,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "2-espace-coiffure"
        },
        {
          "yaw": -2.0813051330032377,
          "pitch": 0.5497787143782139,
          "rotation": 0,
          "target": "4-couloir"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-couloir",
      "name": "Couloir arrière",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.7853981633974483,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.8260507298990674,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "3-bacs-attente"
        },
        {
          "yaw": -1.2566370614359172,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "6-salle-du-personnel"
        },
        {
          "yaw": -0.4319689898685964,
          "pitch": 0.8246680715673206,
          "rotation": 0,
          "target": "5-bureau"
        },
        {
          "yaw": -2.100940087088174,
          "pitch": 0.8246680715673206,
          "rotation": 0,
          "target": "7-reserve"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-bureau",
      "name": "Bureau",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.39269908169872414,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.6310838473814515,
          "pitch": 0.746128255227576,
          "rotation": 0,
          "target": "4-couloir"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-salle-du-personnel",
      "name": "Salle du personnel",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": 0.39269908169872414,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 1.8653206380689396,
          "pitch": 0.471238898038469,
          "rotation": 0,
          "target": "4-couloir"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-reserve",
      "name": "Réserve et buanderie",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 1944,
      "initialViewParameters": {
        "yaw": -0.39269908169872414,
        "pitch": 0.15,
        "fov": 1.9
      },
      "linkHotspots": [
        {
          "yaw": 2.4740042147019623,
          "pitch": 0.7853981633974483,
          "rotation": 0,
          "target": "4-couloir"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Salon de coiffure · Aigues-Mortes",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": false,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
