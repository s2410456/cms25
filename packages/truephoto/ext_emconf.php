<?php

$EM_CONF[$_EXTKEY] = [
    'title' => 'truephoto',
    'description' => '',
    'category' => 'templates',
    'constraints' => [
        'depends' => [
            'bootstrap_package' => '15.0.0-15.99.99',
        ],
        'conflicts' => [
        ],
    ],
    'autoload' => [
        'psr-4' => [
            'Fhooe\\Truephoto\\' => 'Classes',
        ],
    ],
    'state' => 'stable',
    'uploadfolder' => 0,
    'createDirs' => '',
    'clearCacheOnLoad' => 1,
    'author' => 'thomas pammer',
    'author_email' => 's2410456021@fhooe.at',
    'author_company' => 'fhooe',
    'version' => '1.0.0',
];
