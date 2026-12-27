// Arma la home de la ronda 5 A con los componentes que ya existen en este archivo.
// No borra ni reemplaza nada: si ya hay una home, se detiene y avisa.
const GRAIN = 'iVBORw0KGgoAAAANSUhEUgAAAJYAAACWCAAAAAAZai4+AABYhUlEQVR4nAF6WIWnAZ3cOPLcsk+ctUlNn/VFluea+xbeSqt2jaB4zhWw2PdrhrcpM+t4Ht1TwA9xBrM2IZORhH9Q8Hnu9x2i1VMbpm0CePJph/U65mZc1mdTD5MbdB1QP+GS5ayWJWgjw6I3fRlcvDugG+zimt3hS39ePmrSSotI5nyCKUNSOQoZAr8GdeujyvIzonM6cb28+vG2EERKYZl8LAGKVEHIwlgKKA6B+24fhPaqcUlSyXb5X2S7PAoycj0yCo8l6VFMWlRSURkshyHq+WsbT7aWHCuXhrfw9yCNWWZtWB820FtWdoTUdbhRkeOZCpJLq8fDDQz9FIw8dqovlS6O7MXjHOuseL7ZELkIQ+8jWSst0QHbqOuP0SeORnmIV+3o3ZfKO7R6Uj7nq3aB2ttlstrVCEcEpW2N+xjRxkQULHgxY4t0JU2rZvg34U0/XYtiQ4iMZFCO9LsowWPNbWxEGdtCX8E18wa+7TXpgKcSAOXkHhcbUXct8kbzIk2L8Zhc/UQO4h6GH7qquwiF5if/CeCiYwLMysnTht8mloD1su7VVJJikwl691/ar7fs44CXCWJP4LDpIgImI/qkwEoY/DVhLu7t9U+eU19nBKA03F1Ztkwxm54RWb7lIvGoVUk9ZiCZBiY+JTuCKitbuKwVxncGnt6dzPad3oXl+FL677cH+cLNYW2JstNPDekT+PtVfope1bnvvuZevevrvoiZ/O1x0RZZ0Qzz1ipYi9ieC5P2tNpM4PGOYjViCsMKNKppeiY8o2SPTXjp+SaxuYfvjI/u8hU3wihqvTQlv+fdJO3MsgHQUScd6EviaINlVcvIPqETBacn/g64WJG6UaB02rPuZdUCKB3agB4HvVfj2tkCkI8zTDsAw0bwg7r0Ou4yD9fACEMfDgt5+TMChSMnMTXfsVyvvhOs2ZOv8a+/oYUxtLqFqCASXS5KJ1r+b9JzZopH1Dw+/YqnNGtZwhoLw7yFB52JUwDhE2A0ZCoPBYqwMHo6xGZayA8Brup4SunNNddk4sCr5LBoW2gMATYy/gMctKUyYGsTZcCw5HneAWBj22rtYCFOgFP3Ha6f24USpWYahwuASDeT+BDK+nvyKk+BA2FSr5MTh3eyhwjfp/af/+ACz38EjstOWEKSxeCO7MtPKU8shiNbPHere5nrTeVWJSzMe+bHfpTV3TX4Uqkr8z58KpT31kgdJStnCr1aAsBc/2nxEXcRnAvVtL6Z2MXQJaRMFU/YwJw1apc0WXqgG2S+QA85N200pAlza5y2dUblW8eNd3kaRSP/JuAw6IDCKkSX3hAXDL6t5BEZh0RAjONcRdD+4qUbn4/Zu9a2Q58Xa+utyPN/Y/h7tzb+Mv5+NADgCvSAPuFOIBWD9oHasE1RFwIo3dbxE6ZYkvsupmrH7dT0rwHUOpsZ55R7hIkbAmvxU+XRJIcVZb3rVfmLKLp8E10m/YsT5IYA6nihzlrvMSydyw3kDKQI8SksBVS3jIda7z3mm0LsYnfDdv2RzVPguI6+PdLNHxeD5Rl9GmnAnnRyEyuSiEeXjFIEJY4aVLxkFitH0P4o6IcgDlPBe8m8SmhpmRneos5xFS/D3LWz7LEz5Akpg6thyUIBvl2nPDt0Rrjj2vZIywscx0Ky1ElbUDKZziWmBQsJ/N8kitkk/6G4yZD0wrQjpGSsiyvGygMn4qNdBDX7bcoAwAY5HFK4EKLyIHQ22B7slSpVRJLmXKIlgAFAmRI/ebn9xRmun4xfHNAVdS4eFLJd/rlPActguqC+v6Ju7z5s4+Sqsg5P/w4B/WB5Imk8OCU4vv+fXv0JAAuKbzDfISuiLbl23H3vY9vj4VrhL5JDm4KT+fcAeSgRNT6f0dzIIMEUeZ0fuM7yFDVoX7S+MFS8JRgrddAY+hezqNNeWW7fPrNaEaZvbLz/PWmz7Y53rGck3Rq3pLqmKd4NY55hrM/bSKdQQPL7QQlspe7pMRnvT4QPOjASZ6s0bLoHidxWcaHzzF6SltwnDvkbBPGnPwAADAwx74exMOQFSol9VthytPziI2FvAGx2EvkuGbxORxXLbna/UPM/v0/e33wiW+ySbEwTNARxcbuL2s7nX4HcbqUg26Me4ozlixAZWFvzDLj38qbV+dD/gfhjinDnBdaoK8cDgyMQ+LcR4BfpYibtMKvpwKUfRNnAXYM8Yl2TKnrACmgX+lJ8Pk46e4EkuDZxulndhZMAqmb0fgbn0LoCD4ioJSrjYQRhJ0GNAEgzPfwkrvJj/FjkQ89JMO3G2bjIzTz+yLpte3TyFwZJ6jdKbBjSU7LDxBL1dmUCu30F1P6OYYrINNVGjuFlcKnKmum3eX+WfNfDoCeMJZ0wUgv1S+w+uzdGVv331sL4DsAoRZSFRVm8EE7Nikvqmg+bU3u/umdIUCtiog7CINYMAhBDmBfk6D7AYr4y2ELKeYrGeCSZbuGvVKiGKXruRZO2PlgmrDIfO6mbZ7XY0s03bBvFoBgjVKDaN8w8xr0wok26xWRH6nMj18JUqNslDSmSRFXPuRvIQlewJ3Bk4sP/znTRexpm2uKJYR1GWsNL5rRo0rncXM887J6+zSY53zlaPwIgq5mnFz0aVxse903S7jPahs+MfgQHmXactepNr0re4tgAwz5vFOKSqJUj1D94wWOSchPAL0SGYeeRSX0I7HYdGfy34DZ2aXjz82DrFFNsBT5q3vY3wGOUrObk09/jsCUMoyOQXZ0VI5fldHNox/e94NP/FkqEIdlWvlFX1Ezng1xKpaDc2bgufbhfJZgFzx3E1AT+/EzNKLtNK8K+TvvuVZJEZxy0tZRkRsUAEu/0SLgYYigg3SxwMk9w1QxVEItDMRu0ZsNxTezplpx8z937WU67/BEans7m/WqnT6hoh/CxAAIxFfmqmrwt0VZq+o3qFaRMXpCH7sfX06kapYQabrdd8MXtzOAP52Ai7wm0Q6y7jB1XNsTjqbVmGxsFD76XEKCNKm/LJ9mcuEXbLSFIqyDWmi3T6zWnbrW3qgDHVwv0AR4Wnv0wsHpC8kXo9NqCDIwir66L5h/fDKRt9ArO94daoyORpGFr2IBaPjcZ2Qw8lsF3DFTpQpFD+f2wDCiEH5BRcucYBMLDkIoYFuBt8nhEV13bxRikkyg9ij8nyyYjY480fLDuzPYwcvwMWPtVKFRNU69jBw4VGpnxQ+cA+BcQw4lGfN95Rc0V0JA4EwO/ktHPh0A9ygDq3Gfn+2soJjvOq4veIzkJ6wSo1VjwhF7QWB+V4khyjXd56SWXgAZuAkWgIN5LtQrnBOpOKs1ZXYmmI+YH297u3qvOy6fa4fgxAVfc54w2CsDsH+bGYplbbJPHNTbsm65HLuE/+iW8qsOuUBrKropavLK1x7eGVI/cplbiQyzt3z9ZCGgEYk35KqzjntnD3b+9zpAnmdsB/u7J+V7iXoXJolg4iodYguKQQDpFEXD8YAeOYtJBAX0G2uNuJj2OsWzd0Szyro0BVkP8VBItRTJ4QVrV70vTU89+YcpWpbxeXgO5JhduzW53LByF56owrnGQrtpJQpOBpLjMVuz3TZ+RZxchMTjbU48t9ICFb/8nrXMvwvSZK9EOIG5NCA9K/1v5CemHRzjE4xydATrGAvS9aj3IgIqkSfrvjcQg65d+g6UvPsoyZgY6tSMs43PtRFcBu7f+n+bOhr1C3+7dneaw2OkdPQch/5sMLP/nHmKmxpweBx3c77BT1n3579o/8gsdDYJIK+nfrf4+EYPvg6an6UzYXJvLzAW7d5amoZJSiR8tzb1Xr0JzgLUgKn1C8o0OHNZRR9RNh13Y6mZG+UZU0cMM1QJ2TVsN9Y2vJRINv+CxDNz2qW++EpLVccd0aTUUxKaWs+o2UiL46hEi82F62oB7ZU9gvm57SgIlS0L7B6+R4Z1NrNRk4PXbp0+F17U7UXQYN8SLhpGn5phPZ0zN9QMdknBBGgDS9OVKg2W/BqhQXyd0/03filzXA6D85FsOT+cjUxUn/KAMkNdX4qwcopWUoHHg1gLtUsgAqs3pES1w6fIUewuqhaO360/9h1TnHIefhsZcUObC06mThxfZ1nHnH6DQQbgzeGnmkOvhTN7H0oGWRy1PSX65qhVwjGgEuYBTNrYDZyZAfLIgD7BL+/ntjfbulSC2bhwx/l6ia6HQOKpnrLvwP6oPYWy1ZK0Ov4W/pkMe50QOjSyvYpKd2eGwkRoNC03VivRn4pxFjFADAW9mtg+A5rcIC4MfwUbW+EdGZxPe52Et4qqiHfuYG5AIIk0PH9ENU/KS1Pcukm7tfzVZ+PnPQK3KDbfuiJOBWL6QpkD4aFe8CfSZeYXqM+HFKz5k7oEDZsdvVWnAi7stGTn+YCGMYLtpbaJhAEuPsx2ft87yn5qqlKcXPQrph9UPry8ND1FNEF53PdHStHZvKsccBBbmcAFlQdHYsA12t73xk1QaRc04GbK7beqvgsaKGSs3J86ukOYXqBgIhhnX/vwJIEGLIFHQDgQJLO7GblLDb97YgkpS84H7Cfpx62lpITQ0WZVFa1ADYdLwnv9uBLPjFjPrD+/lQ6kXTg+yyQb4i17EgYm0JTkDqNfbCZaguStfVP0KgXmccJdRkmKkRNDUNTM5+9I+NreBzM4CccaQqgYsTa8QRkBW8qA2EfL4dCEY9NPbCNsCsrp29t630ZYqrwWk/FTMCbQCgp+5gyK7lyFBG5x2TUsO1lRXOczvJfkWKYm+3H/urwwGPlRleHMDbkrh3rkvBg6l0RRN0k1DqqT+3D/wqC1YYwdfIQqXKpQdbh1VgV6pjSOvBGQArJcFEa4yaZf7DL8SmtI76P2gnZQRATk1QTajCixqzzwtXnK+nFKsu0H1ICxyPCzB+uhM4wNMsKox9M40wNbYGHZmv34dSUvMr7j1+WOyzFSMElO0gm5trN0u+Z4I/nJVSPpR5h7Vh/vjPkiFygw7iaskK1FCNd0GcLZzYuBbDxhcecxLNUej491DQfHkdHP08bdzQMaKshtACJjGdVSPwPULMVzgCWdU9d348QHFcRv8JJ9EdGw2ULTqEBoiEKAHNViiMBZ2Mbj/QvrySUsfLd3aQdpN3Z3K5wjdIDX0rx79JUQYVry0scRMD4IIEsF8XUKlFEX1BVNyiIlKkrtvon79xZwS7zMh8roBpVLDX0qjG39vFNOai2EvTqTikduxwSXdefGsjTL761/h46SizVES4H/douO4bUonQCf2wVZQLmICjcS/bzBDe8PPvwpenVrs9jKie1Vkr7toMyTNTs+a0JPGB6Msa76EFIcztPYswONHmMIL5UuuDQEmiMVxjanFjgUc5QESmrtcf+4L78CEG3OWgKjWfh5HBgqBs0Wj1qbIZB5MlPc63BtFYkCr7evpJgoxLyoDwqU6IuXxB7skwPLldgmn6zR9tq+/8Bt60uDSOgjaPit0BGsoUzzxPMBTpkVdqpCp/Qb5Fpj2Tan+uxlVzfqOhgkCeSD65yKCRZg9S0zQrCvH7OzjVf/Nsc8GuCoLKCgJXn1Nij0fZnF/lvvczknZgK3wt6yl4UD051cpqv4cYxLaLXcOxBKzRj9funOlGlzInu8EBt4ar3FQvTMRIfgwO77g3zd+wZHpr90byYyWUuWuwNfNt+7h1wBtbRXB+ZTxByXBGfNh9U0/NU0JM7iz19b2nzcFjdoPn4uHAicCSBE9lARQIDJMO3mxp2GrcaBIHWJPYJBZNKDyO4bMN5h3DHfwIhCz3y+ZQR1vU8QH6m9etzr0KpXIG5tFknSb91G39j8OeL98Qua3qwZSHWBeHcfAuL3RSY7sKczw9/YmP6BPFVysG9WuJJRj3JIGtowByyIuU25zs2j9LCrkxUcqjw50ui56q/Q090zDAmbaILLN7S8U16zSNAhtFDvzn6EF2gSk4LHk97BJNFbLnQ7xz8sT7gjiBHatPjcCmnMEAMCvGQt52y3b5ZKEoUMh5RZlI5cbjYch2JVK9mgGpB6lVOywtoSQbvbDAod+0Ip2wOZjJ+DGfMP2E+NQFvwigasdgWplL+H7AQxZYOCHwW39d10Sxsr8tFxku5DjAds9ThvuogDmNWwXlrKYcymVyv/4bV6kPBwB7ea6/Kaep/2ugSU3xIM15aPZ3739wytn81qGyBYVwNjhF19g9Mz44M6ixyQiAHgGIT7rPvEzVMLoSPpcfy+ZEsRaA2h4WV9ItUA8CnbYgLLuR6EMcNDlnJftwkLrYJokjzwN9dBOPwL9dacgrFFJctyp/152Jqex8h7kbPsAWsLFBhBFBNuHurzbxMiIlF8tChzeTkndIBC2WhCCjIJFnbDnIKEmKe8typq9t6BpEZwPis/z8lGtU7v9DI1/M16FtNaCKS88uni7Xo/FUx5gpApHXcd9lKEdefv8134adEzFvAxA/xIQGgPvwH+lBkaI8ZhRF0rzCvY0ZXDASVECHuF+ULhEJnSL/BpXIL3n3ulap6a9wEL6dzOKACJr+miyiAx6y3yMV2xuw/vivGYER9tYFx/mUAEORSy017dpItZR6zlbh8ZA5LHUGNKC/1kAyHufc8PCwm5OXX/d7hvsfAelMrTdMuxTQl7HryBK55meoOpl5MaR3R7gtRFcknYtWdJsBbR8SYK7sabovVEgh1v8oW12ACh0YsdaRSfYfk7J/VtAi4oEO8RN4x4fF6a4QTRNMQbAx1C8I5seCnQtvmFhLokrtmzzvNsewwiPrrD6+mUvSNQIMdr7ZDfIMRW9QnD0e/6tyEYDZ3651irvluzqAvoM/JzCE5pOhipHx5hNmnJIu74C+z4UvBnnISfVmbCxMebO1ks+Vjw6orNiXJPh7y29aGFNJTqfAwTmP43ud0KqsC4/nldb6a4NtTG8vqdGB47NpLQYsAq6zQAnDSeJ1Jcp8R1OQlFRymrWdt9Y7LZLTwQaugqLSWKpAv5p13kroq5jFuHBC2T35aQwhH55hcVOu2337T2WtnStZCW90CcI6NRCkl1ivt/mXnFknn9yAs9cCwAs+ERmLhSFZMe/T9RcgXUnLzOW0f7wzcma+AkE6Rt08+aAz9KbfrMnQDRSUgAjxolDT+Vla/XY9MMoueDVejGbFPmVDJ5yGbuMO/9Xe5JEzn+2Mfl0zK8S7VUm5qgRrB734ME49ci36te5CWvbVHhocE5l1xw2hMkZM4UFqr4hGwnsPXtq2BPHOo8GO/YRCRXKwW7o5/y2/BQh2zbCLZMD60LP8MchqaPezvo/VqPtwysDAXJTS4yraRksQEn4R0lZCLJV11BdOZKFgcoJmwSV9mF/tGtGMfuo5oRPP0CYC/8VTKwkUPTB5JrWPJJ0rfs28j4R1cTch+uNFhIhVFGNDvnUgksfH/M62jbyYAKUkQYdLJjol7uxGkatvUE8+axWhIhwVe25fgkl6MXx+L0cYODNxsPWObymYto7KIO32CIYevw4FmcnxwJHfuh8aBmKQVpMshD9QeZajlELWBjs+AA/N0ywOi+Rp1BzVLKkkwS3z0ykx7TY3gjNVW474tjZ7qsbmntmiwvwYtFUBgRO1nAvyZ/qune7CFraFHcTii0ER8i/DZYfAlZEoPBnwKouYTzNTFLQVFX9Gt1CrrAO9hRfci3xBvD0u1oSO78d2k3Zi9gpEJoKm5HT+GNOQBcCbKq5LSsoy0rPcRS9Cr0cCx1hcCYVLV1ReiGbtPhhgsNYBVj7aQLWdPxNVUxfH902r8HqN6N32BXN7oZfYEoHml6GDyGj+1de7a1QwvBQsmYnxuLyNBWZ31bmivEVbBglq/rQVI47WpYQgzk2nRQEZtS+C3DMY6jov3xh76qASXOQpeWQPyUV1uP/uG3KChasYGnySixiAcnde9FDPI+/xGcPS/ESRIdkuG41ZsiBqa+97aZu2dX8QSG6/xdeLr8knIX/E+SVHLK83aW5JlsmGkblQgnflrShAmgiUSJiKq8eFU65U1b1L0d7e1r+Malr5kr0zwiijvsdJjfJp8FlJIHP+4wKlfbE+fIme+K2wWiLLR+UEu5xsrkzPGmliOf3BbHxdYss8FLMsjRnowRY8bBgfVetXoQcWLSCORKzdtbcy4HI6rSbHDoBN9fqpbW/mQevn9y1SiRaTGPmATVEfPPxqxfMMr/FM589yOJbxZZIK4u2BKb5BfJOJtR2O5yuZPA52kMlE1tRhigPHtj/Kbe0Je/3aYcb0xyZlB/nnBTxg6rfdUQ1Jn7RUgh1KHManEh9xe5ps++b8tv81GYyQ8XpM18CQvWK1G7wFQaomxkLZehvDmTIxDKKdmB2PCH59b67Cn8F7inNWB4lKzaV2rFVr2s1hf8YBN8DHoWzoo8nXq36T5RvypX6eAVFjotQFjSIUvM3sD2BruC2zj7cv7V+PaU1+mrux5kSpkwuiq4cO+sRLCOiG+MPbcS6P74IP8D+b0oXCrgHz6wbNvH4MJ1k6DXpLbHuB5VCAEX173RAtR+NgUEHJXqxMmJV18swFY3/62DPcJk2ExyCPQcNv42GG+HyNfIiid4w3dcS3xFZJrhGnAnOxVnYPcoNxbrapqo5akkQAlcT5yrvH9mnybMY+4FrbWVE0IcP0ukdqAC5ImhIOnreuf8nbkxk0mTW7YxBlsnbdZQtELj/keDxqMYRWX31t4HdYlkKJhjuUHKzagKblCNYvcbbfdkX46OgpIYT9bbwbzY2nlC+vCc9Wk3Y9FRtxahCaAMfbh1lFRUAYKh0HuT6u9Um+/OpYpfJZWCKVM3yhmS4TFWBK4pTEPQFJmvt68V1US/3wZ6TvKTKIi27oQD4W1cIiE86RdbXwgEyVP3wh6vVUngNh7cf2+0cg1bJj6cUuZ8FJxsd2ohN0b/+DX/tPbwBryzysZCuQvgaDlyP5r2lz/gPb+o7rrjWl4IGgTzHY1fDl/Y6ov4zaJ452hURkNSEkIDPuUIC0pPL1uriOfVe1y4mvHuE2RwWIPHextbQiT2qjZl0Ie1/6dEQ4AgMYzmpl6hNo5U1NuwdWadIFnwIttkZY9t4GFBrrgG5q0FWoBIdWj9c5OJKpI2/qkvOFwSFS+vDzfMSARw4TWkpp25p8QrSWyTe+qMj7SuY/Rmqc8SyniJcQdbCjCvRbCC6rMsBtFvqQFqD28qS1C7Wi655egpsuILZxAU/jQ9Yf40MyjIjdhLPDsRqZXvAk8ApsBDmuOIjCahyGbL+ZnQYk958CvTxuVdX8vYdhpIFouZwDREbbR3xZc7AAoKo/gd+zynjX8kIqt1x/7WUQKWbBwAHz6lMucxG518WaQdmEMYL3zcKU/IO0Mti1F0OmyYaS/FAxFvqlfVfR31BbuAPRCUfuYM+GoT6hyM5fGlbqeCQE3iKrmaO4spUNRguZwyEK2pY0SwJRTcUUacHnA9Y795bbO5hqlalnmvo4a53Bac97B5nf50pr+kxyUmV8lyjJKGzcDu76w12xbdNo7WoBEGBaaZ1ShcEVnKIxmrebfcI7CfXQNb6Yx2WiIEoaVx9UxIs3Qcj5p2GbU7JA/Y+5Fqr6FwIA69A4rj0uAT3D/Tv4k7zGSZotVge1NU2twvjPU/jA77qw/4dzR42jPhCfZfv/JXkgas8CmySd3/3705hMwDAKIiiBI9E68pDsSuBgrK1olvO9F8Yg+3u5qaL7qQpBBwld/niR21ZpHSNBHNAWOw6vA+wyTwEbT/vyJdcxwUkYdxRK//Z+G7VPc19T6Qyaw5h3/DukSewsPyCql8dArlsUzbKiJ/YHP8MNuDqRmV+7+WFy9S3yV7wpCk8N+U6VmXRQqEXMjZxMJtoTbagP8mdD6Hk+OZq2jIK4JkNIcxJDo9GR/85MykZk2LoICeWqdkcFJgOUGCsLbgsF5c7gmMvOABtwRjDjrjx9njEBR/AqP+ETK7xQp3WxvYDIz3e1KA8vN8YBHdF5zkYoaARlHalHpkXCqA5Fk90YOLJ+MnZcOyTigjk8l6UsYtnXQPue7tPNKQhFvsSF1pe3ejcW4xLWt2jU+bnWr8gaV5qdb/2LLVJZzNxOdUhXudYyWygFoq8uF/gi4qz+NLWqF3+8OWHH591gEpI2ukC0ZmsggsiqN7i0RoLzCLJvWJuDqd9CVjd+yd5E0bBHr+1Y6KAaCA9tjPDfbfw3gAmuUsypea7QvY6ZuoEOlOPij2IAIV9mM9rQnRDJWHrufDC8frGzHcSmYX65d4L4dj/kzo9xtCFRlCfeDDtrVIosQuPSyyb3EAQaewWOJHqPRXUKiEEaHfRhyS5ICc/m0srLVa4HYNDBFJzWkkaaVb5AvTJmhdVWJqRWD5kQX/vqMNuxYOlABmuio7zCxs8hMDrMnDep9eNMZl9HwV7mYm5vjqTYgWcmBb1ixCfS4DyyjJgDqLW0uYVAvR93tkQfz8nAJVP3MXzgILXCIvOW7HQlZw5etZubzk5dr/PQahHBm3iyPwCLj/3uerOrr+cKf0B0ja0rjoUiwerdhamegDbE4ZoaXneHTBtyCM02ZsLPTI+8uu7hglF1upNphj1/qGlHH5nErodMZPhGMzaGzwabSPjgqeciQ7huiIBS35jRv8hdFuc+l4D/KSrMp4K81duPr5PxkyymFsr8i0OSooR5Etr3+9blodXBb7vZgK6DdCOJ116quJZ3zVqNvaop1p7WRnq6GzV79hFfTFim51QSHpoF8gAZfA36pbz2gydRzMYYAjPO7awPA3bXm78njfPjYFxZZbXcWCVV/O+4HE8qcj+2hr+2Fz6TW8ZOxQe++y9iK/uqQleQR1iix2Q1eZN41P6oF4TpZgM0lv1NYAPzXrsZZsqoEYrS5cw4Gfc9/3bRR/vXvLy5bMY2d4v/tKYW2h0y+h3F0o2q6kakUw2cr5GpM7OtaO7jt6YBOGiYg4Tu8n5/m88Gnv+nI5ZuSQZCCnTQrG/VNooZ7C7AvQXNBo7WtLVHt+LHB92E/PtdIexQYfi/5RR0GhTWS2xeep56Qsrp+LL5+3GYkiA0SjYL7QfJzhuhHCJWddh++xIVuXgA6l/xmRSBl4xyqKViICT5YNArJurpWN9zZYb0R84LhkVLZBbE7wYVjtLFqWBBWEJPwCrLA4iJBzNEjupZofP3TGHmQZB270h4+LNAwzEtVtfbzzKO6bWyecV6TyrEL+W2a/iUq46CgQuZpssFiDvQ7MFag1tP3MgGzzhvT4SxGuMiq2G6R4YHXnr477lVkUQaEHreRYqwnLjHyzHEJauXAeQY4MEf/qXrPbqG5ugtnOWkvuAB3y3OGnCBvJepHedjvgZC86YLLoEumTxR3mysNYDiozrWal8+wvNqqq0hFQW+UP8sRyeuPMcoY8sD3h88vgE5///yw1c8DzwQIHTWvCZN22WpwFtaHirN0I470F4g95EP+WDcVeN5FzKHUgUhhy8h7y3j86wcVM1ZtJ5ijMDmqniEdjyLOx8zEANizd0rlfM3zPSYMz+0AomCj1lu04kS+jTLrIoWehxFBs5AYLfSUKzXy2BQqoO7EC1tS8TzUgedU4rLKAWlCu9nW+Clk3/VaG2ZNuwwxXw1wzOvA3T0LKxityOVwzAEikEFKBXL/viHep6ENZpYAmSMOZJqU2GXUssC84JVdnTf9puDWuKMXrwvHf+QHp7VIySubASAjZ4l1z1xeVT0BYy7E8p5fP13MzBHfbYTaRz2S0OEHZPCSnCZgEsScsByCihjU33e9Y4LLsUnbxT3KZqiaTmzMsQmZSJ4tuV2b2TVu/liBRqO2xs8DqK1Brf1y1GYNZzPCFTq2WcEfqd+l5ftP9DLRDS4k0eIEUWcbU5S490T3SMD56OpMvbEU/FOOa28QWkiCb2677VGohpP+cXHtVFHOk7vSWSV1ngCgMPoXKuNqCvJwPa8qM6o7l226kEayF6ourcE5nwDwsgjqfBpfAZ3venU8mQiVWzhHN0sqsGEpzTHIH2OGrAGlAbOpzHQYkQNK0JyQR62M7S5vERdoFn8wRCPZAEWG4paf0nlldFRmDFIYpPiaSJOCIRJxCowZomxR5yE8OX0Qiki5NzWSMXhMRL9E4FmVpd0QEo5sKB7qi/33ZRY/CK1QGF4f8Qb+nIlQcgATFhJk4x4NC0La9hFakKx0Exsc19Em00KpEyA82So/CecEhw/yS66VDFB9PPcx/olv3eeza42wcCzgY/WHrbMX3HBmpxN2DYvl/FXS9S8Yt4MxSPllfVi2HxNMzNTKd3QZNBbNPbJosNxwuIiwzhOTDWVrUud/APmhv8077iFRe6SiEgJZR7CBIAxFbx/LoBUiJfTxMLlwFL3X0n76MKD1CIGRs3/g/6SUmdwizo4Wzt8b0hfkSLA4P2/ycBVpEQbMC+JbKWqV+/U6sxSdyLAm2f6/iGdGU5gU+welMjOaFcMhVfIJ3F0JUCCFekNcHRUeDz9AEo0QgUMiwHW0ii3xVjwxarV9VtqAjvzk9+9mkJWmM+//ppuR77kOk9YD2aHrkgm6vGxaPvDsPWa/wEFVoywDWYnemM2JahXB2W6bfRBJyasij4f/TFihFqnjbGOWP4VEfHLKtO1gjeUDDsI+uDMV8mWCQ/AVTycdAQ+gP4tY4d8DwC6fh3IzkRJGfANOTRWCpWVMr1bGcwGn4HEDyNKxfgKc0z/hIrwhDgMlDU2y1GhQ9Bts7UZFbuV5FyYwBpXcOjb24eh7j7aw4lqrXRpgVxBAMpWITejslnIL/d7pC/Fc3ySrEdDkVzR1Ulad6WdK9gjjhReGLDt+A4u9sHAkzgPLzK6vdnLKcjcdEyodCIR/gKjnfRRt8ocOhGVEod6l428H39YXItTq18ocwUYrfw2Xxg3frZnwUFI+s8Zh57yEanqiPpvYsbaCZNb5LfrUPy2dWtDh9FGT72dUiXQqm8WBDi2Hp1TQIeUgElDn72kZbrh8qCGqrZNGgbKxEkUxT9Xq9wk8hE1n7z+/F1O66Rejyogsj9+oEAeySZKqLoRdhpEcLm1xp1EywB6cQyRFq7U6YvJ2BUpaNv/nKhbT2HaxoJUJ1FuVcEiAgLVe26xTVV9XgKgR/nK7dF4YMuQYBK/5noXEvV//9vEYi3UAYeDzKz3CgJP2zDSKDOX7MCBiFxj8hagVNhL6OTDhvmClLja+KW4fBphlo66pBwDUYAHHYNMn3jAzzM4xAjtUiCDkkvHjCMJGiJek4HWH17MHPS/CQ7KcHy/IzF8uRvSiHO1VdC1zWqYeaqDwY15DbrQRc1AvW+3ZU0VFdP1/OAbW/OSY4mvXW7Cls6gG3gV9XwDT1UZCYMJg9T3/mxrAYcuRqtZwlPAv4zATpScevfrhfw+jFp483eIjwfMInuP0wgvOq6LbEndRU4oC+2uW7izuMXuNt7MzUAh5U42rRujyDUAudR+90dUXf6C+JWDj1IlDGTC9oaiiStmxKVdfIsyoKPAqCYgdH59q+wkDwmEHWmuo+mE7AFJRJMLdAk3fSLaKOq8iJQ+51GmXEIfZpYBiXV8K7KPXAHjVxVpwFQf+hgQTpG+Q3IjUO6AM+UvAM/GDi5Su7wtxoIvidJC8qIzFjjyIl24jmO3toe6L5mmz4tFjQ3JwC593wFeNvYYmzFg95+XAt72UyW/n+GhAtXRc/TPYanWgDER84F7SpL0+6FdI9e2iNgLqRvTFShi/Pt/s5dICoCs5Ie54DdHgyFfMa+NeH8Oex6Dhbt1fe13RZdcjYCGE3uUajBa/XVlGzgfw3NGgy6fvCtOYM76k13LwVIuM0kp8NbQJ8tYZ6KQpXEKgs7JHDZk8Pe0GGdXs1UzQlE2VOEoak80Cve8uVEIYAqZbs4FE4T7u64JBDnFrGtj1N5KwJiLagoaznoxrkTsFOMIj760TqA9TzZpiEd7ydJNlNJsunvoPstFeuW4RC2STTxwk1x92tNAhmNH/NXEYYzT+eDSaVbkngbqYNQkh3JGARPJfjih8jjU8JnaQHMt6RHC99LkS2xtnTKkMjOI6+J7dztEmHMXFeu2OtffQlxdaZX9Z0Kfq9L5Gr6qiEcFDpa1sXOD+1S7lXWWgKTyE3bq3W+BwMcVTlxGPov9+HVGDJeNQ+Qdy3uJXVhXF3WooYh/tpdIgNnHk7CarECQgK9J15p99yzg0YgBZJIIaAUUsJsFpyLB/4MZ3tlFMh4j9d4nT33FcrfrpoEbsCSzQ/knzahhjvTrtxKl8sfvnkc/BJvFl0qRS1/1I8woRT65JUyZlcdgT8mL12QKng2kDyOOE69u8nBIPZ50Dw9Sj4TvZlVY+Cs0mga5+L7wqv3/OUFcPxcfFnwgApaS2VHwwrtH9uEuNQAYCrzcp+4X10LcFxtLwu2By5p6blCXcUeJq1IxDa4bMfOPHH1NviqAbdxRvtPnG0J8UgGtZzAwhagv+kjp8hu8exy9J3nO3T0tIiCJTo9qEk5T0lXMfdE+QHP/nzMyAJoEXip3Grnx/3J1VYLqzEt0ypeF4SlrWMfd/JYAQeSCD8E/Nj9ynCnqDB2zez5xCAxIkgEIzPHAFpkwmE1fr6A1JoHhwlbLWufWV33/6R8KcDIH9H7Yx8zGFMfzUo5y5oIFm4j1w193/A1AEDNp1sNI08kpDH9B3vOIMbfpcEHX9ph9o3E3C3vBlJDGttfHrZtZYzYNaMShLME5tng4eof0OP5SAnXeBXqn1vDuzoKKY2m1UWIlQZz2iXC58cVa4MvpLglS3q/1LMz/m9figIgs+nCE3SZWkJPk/TO3bMLdHhZKH7PSe+3GiaXg/ZuNRubdA6JzU0VLlTuG8sATCKOMMhJttlW45gQg08qP0lNDULdV/Q9BbkKs/m5NoMkcHXnQzJcqMWeKOzRwxVL5v6qFeZo9PUHvCbT1IpazzeB67aaKNyQuVPWf0R1sY71yfTk2AapNDj2q0alHCBarPo/RQ1X0igBMnYbESL0nZzEgtp/CjiaFkuafmFlrkybLtYRFsbBNKnGf6ABECwlzEAcbSf/OEm97PkPAhbXnBUk8VzgHC0PDkXUDT4p9h2OOJ5PvOmEFGsM2e4Sise5pspZdBOjnbuINn7YZ36E2jW4b73uqIfr0wBTqzOP48ryxiY7EScuRI+dG+0vVnCgcLzw8/yybDO7ZKoHpfDuAbcw3wgmi0sZ4NWaoGhP27caz4ZC+9pStkaU+9HnXbZfR041E23FArpOY+jBw7pX+EmL0EjhmjL3OzlJQCwI5V/3qDiPE3sNjXjGeukmPKlk2JYkU++bJPwfK1Wr7oNaFI53J2fJDD3V5b5P48/i8+3X2xBeVEPT3KahBMwBdxFwufrXuWaOmM71sXSgk9GYKS5vvoXsTQHQ9ZUeAZkT5iAnaefFQGNZ6hm/1tvo0s/WBLZRtC8tb7n7tdz+f+nxXbpq7X5Otsbr/UsUUMVNg407nRmtljlxIKpjy36Z0pET8GRE9eNanUtX/4cO6wAMxWovNkqCBvtAM8SyHR3rKicNOcTvjqOrpCMljiFPThZgoC5axBWPQMFOklKCEuxo/NtrheGgH+XATP6tLCYAgXrQcLmhQsWpLulPvs/vsoUiU1snEJO6TrfvabTGfhuQ8SV9KnUTxXcJew0fS6h3mzNW4zYLJSKGynV0EDOqKMPiDlm6Ci3jylCUZvHuFyJhT8ct8IP5AvJlOSU3/e5zvtBJDwSLILowec4r2UCB+l8Jc6zXwH9Fm6WWJ+wwTZA+Sd+oYltTHLXcuzvlx4TiPAyn9KTdBEs2ZDdw2/VbxW0I9kyODm09ku0rW3GjKF9U0QasA1Jl2OJC6cJ9NvkGi/5jAIYQ3yLDERGhT9VnKlCxi+31U9HHXsVc/yLanAEWl4ZyTkYiLMdDVGRIpupl6uKxWEasEe0Q/jU+fw4T6I6t74zA4jktoznAti214O0T90cXXtkKneXfVqanj3+V/s38525vqYCKjaRIDAE6GAKHaNdW9RqV/X5jYUFsMne1saCc70nz2MB7nkvLLNxVCxz3/7iCJFjW+G6BAEMnHCIoqc5LPwNbkyph+zAnDjMNa46qzDv5JI6rSIrKoO4Zu9N+N5SbunnEfxYXJ6wH/XeFcu+oxtIXaOhULMBSzUnDT6tfzQpQ3v+jHdnfey9vIaCZaviWDFyZpL8qu2J0ubDTqcYBgFoTwCEVETRcfekJ/eQkD+VFXJcoGN6X8hqkEszUXBYKWPXEWfcURGe+UyBaOrTQhY8C22O9OdJUOIR7OGXFfEHNFJY/Ss+nithEYHpqyuMF+UVb7+fjvqPTabOifY7gojnV1mkKDkXsus0Mxs9wZ35o+CPttaXLmXfYarNN62Wc2mOm8HpD5LbV3P0F4oJt11tWgA0eAHtQ3JxJpns2WEecjOY/caTk9ff3Ch2vQaIGCzBVvELYoC9YWMF/QPSKhMqaEWP1693pa8jJj7iVJR7BywNDhRJkxqZZokJ/0ju0ZvQ+ckAW7ja6yBH/s/ujnOmQG0kft6ixjVye6tAjpv/BS799ROM+M4cqZR/1GL8i7tJS2hoT9RLYEblzDDUzLCDUD+bDaJ+2j87ycQJbRnBj5s7+4OuE4UOLqyEK4yK7AP73xZeWIoXMtMWOecddn1JiXrBkdu7aG911qiUNs2HEQC8T9XsQlH80DanSji8j82ubcwdKj+w0xq35oPjC6+2jI7LyFfVYI+0GIezUiQTQBcVfqMDByRFIVPmfzLPgD6p9HAfYg0MqvJlZIPa+7LmL/IHu3ZJ6aHz9kmIqgumw4RsBukztw635//57uR0buxLNl3ruWTG/0Nxz9hEqtPtV3eN9VVPPiemj4QP0DFFkhedu2wQjpfY8L26AIpTsHniRf3Aa0iSTL9NNMLEz4L7xI2CW8+1rS0B0GvDd5PoumHx6aAwvrX5nE62OMWD4qwuqFg0LuQhvKfcFIzTj84IWNz6qQr6naDfyNnyTAgS9E2A6FCYaF1FGAmT5zioKgeF76MIVAmamw5d0KhK7260m0BpVnoOqW7UJBJF9SKEsRHzBdhh19czySVda6wsyDgQxKzpMP0ii4F8TBvgq5KAYrYFNQVytoT5Q3XGzTIlBmTIeIfGwuJJmkbb4lQeG2BLmEOUi7g0hxBKXHi43JyuONw45kmvZUW7BY6leAGmyx3Vi/XeMMFNcFMjBIRnnVQS19bl3liAJmNYERCbiFQDqHZ/+RpwpgDK1e5LWZPb2KK4t4KsGM0YtV5IpSnN96q2+F1g+B9PtYWbvVsEz8vcA2ybkmOsGhrD/F+XfGD3vOmLvCTM4sEjGRXGGcl7dRrkKIrmvBEf8fJp//qfqkezRnMdcQfSL6KHGN2V9Qaj+r9xe23fnezjcqUhrtQa8A0vGKsUcDjEBvM1uPo6p622wIeIb2wE3xR7S4mK2macPc7vvRwNiEwAym0lOOLe7E6Szs+Fn+Twj7dJLUPZs4Q1JzUz3O71d2QbQX46yGvbOAaI9IHlIzFRTrEdy7E2EKKmCpFmuOlJkj1lOaEh94bnKHIKxRY+N515hNwRpDhaE/TY3kbSwYPr6rjpB9Ms4TQrTT13rWZ1L0idBUnBVAebRV6oGk321cce3p9YN1RZ0gY7KNu4WsJRHu5bIVIrzlqi/EMoILMojg43RGa49n2nHTANQ7SFYHaAIL1pbzLarDRgJxcLz9HPLKUxfWzvu28hb9IIU8pAiUNeIfRhX8vb/PzVG7rACswsxRGKkahkpFEb9KmGfmuqxJTDehNb+ulnSKCbp1lfPRl+OK5CdaP2B6hqz5QE1F5ew7GC8HQhV+UJiRaGY/MBvaFqNIF5b0Trxa+8eB802xL6bFE/20W/30cjT8dZnOnpSQBqrLFUNDRcCbpgK0N809ypqJrmI4pYdreP8aAFQsn9/7jydKU5fJPbdTD+kHAIDtc2YmEDruRz49A5CqXFPzQF++aJkA+EBu2LGExqk6CrK3tuClCEXAOdvWCNi5dQlhdwE4s37tpf4KCqXBjj4n7z4X7o2XNvL+QRWMcBx+EZ9micJXCdYbzf668SwmhGcrx8glHb1Nv6+QhZE9UL1A5TvPuzJQ+W5XXj34o45b5zthlgUaL2CXEBChCZ76eczdyLJER6L/rPnx2NUyUe61U81UlaMjK0pfqkqkBNaoZQSJ3sbL6s+BM9Madsw5AOYKwXVFW2nIE16ABLtiV9oYn7Lyx2e/EJLzlYoEc6O/u5e8BVhmF3HZUXBprTuJBB19TIZAzuaYdpVgspNwWYQGwWAUiVOCjQAmQsFRPYJyNAUI4v0rbbeJ0JV1LTQzfpLR3kP/fKE0TP9dKn5ICak4zObTEek5BYv+IPbr8gj3JH1U3Iubu5ZCPKcIS+LUe+7mSnpq5hkM/6Y/d750p2dCAQy0Atj8iNNIfsvJ1q8mUKCxkVJTuGii9X1c7hCtR3xq9tBannPCNnGd0Y63oEvyL49/+kpgufuaur8C3bxBO6nmhI0FQSEaBfruDAvBA2zowZGHExAH3qcXpjbicobiauE0qjRcdGx9BMLfD8rnvIdSI1RHjuKHkZglFojvj+VN1374HwKiKJYoGZZfwWprM0HXCnlIfAEq54lBCgI8vVz0gY9364wqGsmVwvLGzzoCfTVNJidfHxs+oiF7f+3UtddGJoe4IIZvbVbD6lP09zWHpyGjuXN2rCkdlEmENxWT/0mo2B8Cz6vuhSmo/KcEnKgTfniCM+U8lEG+uJGmlkutsUhUgj90GR2NQJOjiISJCw8nivx96uzhCTj+ftNAi6HvhnKCzkJJ82cYpxfAYkTNnBlRLp9mb2y0XVvPx7zqgT3i11n4zGD5QtHHnom/gfwu/rKIyZcvAzIvCFQwVD5rDfEHZwLinsZmtUirDDxBDAB2gEd8+HpoBc7/uQjkgsDt6fXIDYqyZPwiGn8HngNxnDktXbCSbO/QyWouKdMqK/DgiSFT4XAMXQLKg6W6WkPKsj1eBCQEVTagTWx23CWVGMzbwE0BrmI+sT/+Se4BOHbEDskTWp22wZ3GrBmfPrifRmuqRng0+zC+GXpKkYMhsmzuRwAYb5aE1TQTQAaEUCe1ugl4Hsj/avBXjqk9uFOkIiUKFDEb6bA8CEOAMRfEzwxCuk4SMu1fkLwLHLCv/pwKLFFQQkcneT3D+wCP2/DDH8adgTdgH3CVpAuQezClTS0Hg8p8exlErgAgdH7vlpYCT9h9COL58W5TfvNlXV/Jf8aW0qF3sQKQSSiSZxwj/S79tG240U7FHhHq1g35YvsjI8/cdjI7aftT6ZBYpNRv1LwpHr61sc2iLq6M5uk9NMiPuCJJvRoRQKo2u62aeCPSUg4shv8iEURUiQj9kX2G44CnZ3nB6u9F4Y6lv6WQT3+uhE+g/b+DBw9equsJrrnANZV8of5ncU55FVQo0UtmzukDnANyZKmGU4ezmlrH45UGcekt2Z273iTT70ZDJlirqjsUMUoCjEjIZJTAaCz6vbD5+OMJ1tY+hp62e2Q024oOhYraHL7I6d2Q17vgxxy4T3M3uCgc8d54RA6eiS0iabhiw8zFWODwRgSw/YY5IhJ8gs4Ut76EEnnkFmlfUclD2OObuhPKQL1b85e7Xns0xlRD8S1ZdKNzi3QsDb2pXbMn6DUs5p7GpYS+tljecTo+bqVU71QvdY9/09GqSJbX9nYF806Lj1Qqu8i8dnSA5P7dRRC3Rj/aRPzlD7UBH7Cm5NLgB5JSuh6/c2aMQufpdEf/h2hO/EG3TTtCjmTu7A2zUH6+AltOCg/XuuU5ioZsHnqsOK7cF8Avn8KFmgBDPBTS0QwaqNL0Xg+27QpVgFVdJDxwtFvP7EYJPY1lsjaNSF38ClYdrZ8fE3PtmYN8hocPWA9xat8gW3I7P/S+h8cAG0dl5unNvkybTWcRtX6QqHBOmJrRn8b8a347WCQHVuJkW5CEPrA0u+vu7zAZZ4t6sFUs+yFXXmWaH58lSoWKVEKosewW9cU0cXl7D43BPgYB57+Ad3k9E9vvtwvsT9n8OQ1LKLCr7/u+yCYXQxBqqiXmZCjGx79JYjwh3p7mvCN82AIF8Li6QKcya9F+lfVqEOtAbl74lsul6zYUNwkc9jMQJZ/SHtkilJdln59vzQrIULq5/CAMXtDMYoyLfEd6RsVtwnEyq5PnOsOTpu582sQ8izS+gGIUPd5tok6q1oEkeo8pXoVt2zQTQEQu4xQaYtwUesBEVi36yu+DRiGKOgQ7bYoKUjbI98EU9SRrsRofbBF3F5nnvIsHQ22yXfbZMiknD9PrL8w31KdbAHMmOS1x7FiGVyzkP/Y+pavGRC1wu0huycCYxt6TiOv9vLEG/W8R4ovQUXNKfavm/xJIFwAgeBbQKHx5RpJENjZDPA6Gv77a63fVFJrqNkzhVyKDzYElZRgJGTPLAdrATa4MvIP0p88byGRcVZvD8YPpNjvohQE8UaNtKiXmJpxD2sXTjfNzrov8nXmAvf/NOu3Ic24TTwRJxPRklNbcTgH1xYflfFBkT/GixQSt9wpzxomNRP+/sfNYXQVdgPo06K/Ef2xf+ZjByg7QE+U2oQiC3VaFwqpxLj6zgZwmuGngNSL9kqSMtTI4KN8AGEbHyphhP9TTpi/2mkaNYVzdhxx6+fBHTLUJ64eMZU0je+Ht4IqSZV51CN9h/NHF96cHeaG9aeCSycLcsdxBs/yJT4OtSMUdKMaxyHjNWSDzkNZaq6+8HTde1yQYtbHDkBVDY+1bF52L4E6rDYBks5OM+ROP+IouaW/kgUI5VxltBskQSQUA9Ewn8UA+QrtvlJhyDcDNQKreQ7mUY7OyUpz1pQOUvuGwOJX+2HMEnQgPMkCa1nNr/EPODLq5Rk8xxvdA2TxyibNdXWX7QeoaMDIfzYSB9b3LeOTuMkm1gwITsYgMPn+1w2B+Q39ZITUMEkea9jOAf40pXAo/U6F+ykkIciE9YoJTjjbXZ19XyCGP+hrJv/UyjZGNBOvXliebz/cDc/gKSnPhwxioCsCS7r9UMQxvvjqXzJABL6i6w/k+D1UDQ9OtoUf2iAUqT8rBI++bK7ZC1mDB9lp2k3h4mEesGU43BSg1v/hrwXDnngxkcECiK+gdYHHeS+AK6D+dbDC2rxCjRncaQVFVcy17wFUTuKjm4kG3wbYqHZrn+kRqwEPK4/f5sfmG2PDYz00bNQ0aNG98lzhJsXbWbVT0gqIph8pAOt1sOydWNwIticV+5BGPEFAMAIg+u+dpA3gWiubuf4l98P4YuMcw2Q/CEj2Oc8/twKpGVpTa2Kba51+FBzE6Umt76rfPeK7Npjj7VwBBGROnD3qw8E0Evo5Eetd1BlcuQyYYnSYCCz2SXJHbgiZt70JrIGRCrQ3UEnfKA12DLLlpj6qGZS9MhlTC6Dc+mb13V9wpqj9OwL7PX2eypzCLz9ECsZBJuGcxOuqpt0u1mrKDIX42JgBW1QrXJyQD0rmIPqqRf6PmBn2VX+QiU/iIDBa/X8K6LoIAXQrtKo/VmPILdhp+wjHXjVGlw4y5wVY8K2630dW5JQt3/Bsiq+ALgoZD45fFUzslgnv9NONX+igNbdc7pU7ZzA+xi3cLmj2ugnlskXT3RWxD9Hv/7IBNK14g1qGpcY2jHAuTlfmBCtf2Bkx68qNWRBIhRJCjOfgnQwOaAxPqOUQ9qOaLUQyPeaY01T064vDzuXJOs4bAa2fOjMNQ1K8BLkxwv1xouxU1gQ+1+WwCBPz53FHh5/GrgHwYWEdrI64oO/6C9QB/bFB1cmZjRIZBmtRBIKJiE7uT1A2tVQD4mOSrdq4MJqa74dRsrfuAh2Z0w4HtV/nQJ2fCHoPk1O2NUhmq5UpZuTr9VTa/ZOGJWnJilxiFGDhAT2t2w2rcz7vhNjUef06ANj+TCCUwZduORS2YLRN3yhqW5QOPaoez049a48BB2nxPHE7oqxoI/cHc38cUlak4SUJmumLBNkMSieVWQqQMgZAL2wvkF77JUsJDfYjw1IOw8n0PXE/dQ273/HtbAIaHDcnL0i9IEclRkTBVGv8l2JonUw4o1c43etIb1P4xi0B0gTh53xX1FQPAfmPHJZqCPK0aOYztFyzQg42+lFQDS7Vyqe8i94RAkOXuS8XHNAHu9zRlqVI91931TOC2f/Cg3tm7L0xgxLMXMschgXN5vG/TVHtwhMVTOggZiENwSKm+TLYj9RKJNrT41cxVsQiv0pK/n8CSpr5ZgqSIFo479TTLODo9r+MzLo8ObKB9HZ8hkUTojaNDtq7TztixV29EjiOb9tCF3uG5cKsePNV4iAFSJeiFAPtDgwwqUiFKRHa4lNy/HCQappBsoUijTbnJsJX2cuWzxd2dbpgnwAE+B/Oj9ESCyEDjsSI/Lp4QJflSlItlndXlgd8xMTXkwPLhYJe7+8DV2sKrA8EAjE6b0EbAIjn6I3p+f3DNbIlkS8y7Yf069C2rl0DoPq/l9+ESFyudrnYdWxxaSniSspE9RfYQl0gxJf35DnQWbI4JBDY8SRuA1kEpvS77ewrqs7746Y1fbj1/Km5ZWoYQ7B89Ngk1zXM+YHOGU1QTUs4FPB6Riof2osvRU49DOg1y+Uc6NE6IV2qYJ4sN3rAV+w3gqwrfgEBek7BcN2ueO+zrleTQ5PoZ7T5Bp6L6WX5LfxgTdycCRFBmRd/+rYM8dUe+hglOmnKkeSbyfz7oeXE9hgOjURfbRsJ16WXjfGGWa8m7ObMLF84B/yTig6rinX5rEvhyH0rxz+rKtf7OSpVwQoSebG3SVd21UgB0ZYVT7d0st4UYXJbQPq67MTbhsGeya7Jlj+SyW/IRRsBxuLRjd6YyLsH/uVvWVDFTSxJn1y1VXN70hz1TF77HwgevB3JnQDPSULX/7Ht8ZlCBWOf7ia+nNX55cVn7qG9eVfvw88ZpZh8wgzL7yEf/GMvNCtoYG3SVZtgUKj+Aqnddkl+wvi2qXvG5gQXonAS9R9Iz9D5CA/tjo1V460P1+209Tj79MH6+iSiq/jOHxXBFp6DhwvVBMJq2MUh/Jpm+ZtR2pNNukz1Am1hCdzxdgN3oMu3PKjty9tjVDV2ll5F0mpKTcjyGByaqIHOYMOSlJ0b2MhuPMym0GDRL2kiwwmyeh8kH3TQr/HGpUVMPSJEidwgGYVeKB0kFfoLV1NKHURfWsq/phDV8oae8SLRsVPpFaIO0DoN77cXxo6KFEzBTD/rD5Qm2eUuinQevQAUbxikGKXC4szIvibOVNb625BpPzL6b0mj28uPTfkXomkYYQkR5aJwNYdCj03rEazkCjP60TqQbR82GtO55ovoPN52xDmxQ8I24wDEGJEKY7p5SHxmRTR86wuss5XsdHkIE8y4Nq9TIPPsiIbGR9RJOeZTDwSLty5CkPjYeahfQGwILS3qLcOhw+2En7XZpRGCUDwrAgQAQtgi9npQCDWf/0eW/bzpJLC/k8DWyRjSDUF0trOoJtJTuvZllL/K7ewsshMHaZ1M4laWKZaQX5D0lY89wPsSka6oq9UAD3XZccSfY90pUq14toLlvUxiijM/7FTXvkNizJtvwZPwX71MzdMjGxVeyjPkDP3cp3awp8hiuU3WExTC9TOAoD3WvvhAbfmHP4pYrwy/DYfvAQEY8vnhip69o86pfVIjul6HnvYNGyZRrpauW5hQ59Ws4XfpE9iDQZqqHwqyOteFQt/t8chWv8bfIsbMbQlytCZ0Tes1Nk0WQfoy4XL/5OdcFhy8AWjljzsg0x4ZpUXvl7L6Qe4yAtswIEXkUvfhd54Jo0/9ha7IcxKat39WiHRV2hVTWOQlP2/pGbUiwUG6paCuzj/1fwIzPAw7FdiB7Bga7bG9m3AnMb2QLjav09H/E1LUcLWXcXNrJy+sYBLTMRjc0xCncJESTNWyFg2F5i+GN9BH5Is6ykDgVVg0+WXjD7zWnp8FDWLCq0H1EBcVMWCPUdgOxWQJSV1euwogJm68FYDxehOs4X3W81G9cYks/UrDrsfmHHjxe3dVgCGlG6L3fk17YQkF99i+HVQCZgVVGudGpFlOwlv6YCfqUHPJTLVpwiu2IqYgQc9kqD0FWon5C6/V4AyaZU1RXZUXKR/BPVr0/o3yPGgBs87Ev5EEErLtFqitQhCOn2th6D6wxeXul7GCo9P4cVl5HE+EzVVFxMe1hobuRSNh5kO/1h53RnGG2WJ+77srwOfU4dB5LO15FpA+3mupOAAkEfjrpC33WTsmAk0CYRJjA4o9f37Kb0Q/cmNAhcwa7ebMf8kRCJ5JsOD+JCTqfrbacDZ06x8snn/9quhPhPgROs+/El1R1RCyLJvtpONS4uKzdFwqC715g+l1vx4nk7XTp2Z+nbQ6JnQVDt+/VMBjyM+66ZNbVvrcAtcCtcJ1LS9pgM748AeZmVgQ24Kn1C0PIIz3r1/CFy/5tVlmforS3AAqmLMN2SKnU+lMiBwXUrkNbJod34DyE63+scsAazPpYaB6x1BuUNGieS3bXO72eQfzZU9g/veCAbNRnlicSvK5ILydwOixT+UFoqqnsn1EUr/3HNNsk/14L8jOhA8+10dtUwkpRWAXwMFH1sgF0ZOMLsmTZZdkmKhxXZrAJx3h85vu34FYkIcYJjPPMJyXD8FM/x5ZrosCiR1cIUOW3VuIT/qoS/oaf91fxiexKuVGvPZfulGsQxUvU5+hkjuGE+1X0NmRn8VpXLnmbKG3EknJkTB8kV1r+MmlF1E4CVjsHP9eMtmtbHlzJWz4a+3A8Dd7eijfF/s4s+uY+lHvC+L8KbCFYkhisRH2HNtbvgYA0ZHbZ0GeOMR4L3PrAF95sklFszBlyuBRDArYGXIDAutIWwP24X1yPt8eLatJ5Z1SbWZHm2zBavfag32uDUhczx5gX6BTtCCtLXCMltbM5d1tzKXKWwdl8OigEr1Qjm4h+z48fvmdxR5EvNhnpQ3gQG3ayi0YBGH5YAyHKJV94aHX2H9pzAyKHVQRwyUm6lcZ6U4gN4gPM59sTgEtbwwRjog5CYCtID3ok+PULi9vrXXy2lEAFwFXdaI/j8GTFX039BnJwJF3nD7eEbkMXnGVTQO+j0YJ9t2t3TxDffH8Oe5xT4HE99uEEI8G3fHFY0wpDscdI2+OerXhtYmbMLZGBMT4uHpEpu8BolGmUAyj52yTVF58epkH+MNDGtE86/XNgA1fNZ62MvXZ6TazQfDg9phizetfjzVthwnlNfeW98aNvcsRtOW2jgRXGT8AoUuWXX1q4QCp6y3MM/aDlPoVRLi2HVU90dQPJ9DwayjrugHTRCQHESxZuwvYT9M301frrZB0KuvFyMBB9TQFyGeF0Amhe0k1KlmqyeV5udL9GJ+kK3BImNS43xNfsleU03MqDaRRfFYyEWsb3kwzWXALeFhoz7Cc9bVmOnYdSyPIBXLcY9nd9NNXVVvhpUIx/xvdAFmtAMEV0MwfHBMqqGUP7rjm4PsauJC9MxRxPjUtGISD96gsP/5JjWGn/ij4vLtU00JSjzeLJm1tzl31ZC5JdojiWjsluTnMQDCxZ+T4N6FDOzgvqw23L2Fs9qPDVEWoE12gbhPjRGUKJXkH4HvFvLYcNp18qxLipNqDMhpZF3NRoJqX0yz3bfa9imNIoyMBs41ptKzg/Da9SgTtH3hTIgYJF/Bbv6uQi6CW7hdiFZgEt+/XDIGBu5xxaKAcm3p9IIzhQqULOp5HCQelU5PjCI/wyg8lbLbrUBTLHLzoWwXxzzBFGnBvnfgDERbPkqN8HMuxxG97BzOaz/4uwDTIMRUSDfMdERehRxIY4fGA4dnAgG1VPeHd7n2/uj5IF6ElP38BmTXMaoM/mBKQk62NZwIE0fIdNTaAHzyTaJf5h0tA2BuJCx1Huqy+hmpzi2YTESsRMf3mVWeno/qH5NjMAjwk5P9z8h/d+fAYD24hykWTLVyD21JZdZTIj1ZCmyc4HvT9Slqw1gb1D7PsDx9fZVP6yuMG4wJCm38p/WQoqTrp94GgAGwmFrLmBqZ28niWtfjr1SsCZqF1nXnXV3ZJF0FzVJuuBn51BNoG4vBOgGHDeHPvFSvNAJbeWDEjnjkdxnRKpH1VyL6Eb0vot6j/DfvrOAvOy1RvYbWv1krscrKtwUiAnGWOQDeRe4zCAyaeYAMjWx20voDaIPcC/pk53QTs2LqXmiXOF814dzpeyDV0Kqu2Vz1nrlP08AeSpf9f7ujqevfpJ+2zF9Ht5bJiazSyZ8vxOxC+++4mt8xq6gGAWeUNi0U57npj1cRI51+EPyuqqsP3mupVuzmqsszp6ZkqmmP7elEcv6xI6fJKEGJ0jlfCgptoqcwkFwD9i8axMObysmf14NK85pa+3QaWIVvsOvUSAZfh7FU2sG8bn1nlVgiC1UkZEG/zd1I6cENzZ5Zpx6N09TyHZf4F+EOqZGE27jMDUfmpuvSXc3PrD66rJ5VFBLYE4SQ434CWIjn7ezuJqFXrOfYg/f+MUEmIvWrMAnPhzZsUAMRAauyCY95pW+YABZ/2OFL8S7eWFpnlHQa+nI8jIPa81AZf0nNZ2ig/qgFa0ub9m7dNCxGHJsQ386/k+MQSKTsbCFp7WahURYCJoOg4DL48SQNcD7JbaZemsL4jBO77wmoTHIbribykUwu50Q9J8q3O3qesAA7npCN64uvImQblNEx+Q9C2Mvo0N1kxzjMTMg99ZPCRDQvPWeKNQ4gZMPVHUqrLmFG87IlsxxorgfbaUg7Bn/oK3jy0jxvqSkS+EUqSzJ6SSJhwRPtP0PP4/abbXLOwgxX2SPygk3DmUY/mrTWyr9AorWAYV/S1IrI5ePZbKwbAZAwjyaleXmk6bTTrFVwtD82TE/7UrAD+RqzU9t2O0einIb57IFmwkLMOV7fdLQf4IQrZ6j/bNXAlBvkdthHudFIwYhfUT79fP8vu78JoQ/PXN7UdrUUJiGTdKk19OVxlJNQo0pOiGOWhoqXKRFVXuKDVpwpqNUsLYNW6tXPQCFUT1G01osfQasuT4E/h95jVxFkP1RdwOiFnlj7/g40M8797zDlHhxjYsTm5s+8C3ZjrDNKV7Y0aSEW2cLnqQyPI4iUwXZxM+Ojxu33Ux8vAmGrlzQQc2MGjr3Yp+UT8WeINKfmYtniEAKdDDUEXbHWEp3j118xOX2OtikbpEkMi7/40wyzhucHs3CSzoJs9DFX7qxRA8y8IMwOK5XU2nbpslvN8BESest9Mb7G9Tgog4xEUz9CByGzPHnz92PA+Ldrj0+OGAPOT5Z9uIWew7pC1XTja3Ro/fL1EzsnZUf9X3lHn5A65u65mFCPDooxkDHLqwgvhun0ZFE1NoM//rMgxHTLWhiandcoDKwTjAc4fA1Dv7TIOj9ubm3Eouh34cHBf3nQiTCwAQhzp/eqRQfVNQYRtLiDLM2nO5f6kjkewUenO6EEOxSGCb9ThaTdmptYOR00hv7IosjXa3wAwGsfuSYho4L4jJkYTIeUXuBOTp01+RVwDgxlADIMZFT0nMV/GPx2qWnRf55YLH6YY2l8qR+5BDRCkdmUYmieggNo1Toxf2rnolg6zAeVWwcHZ8DspFOJtQ+HNp37UWBcZjiW0KPVdGDkxRwArxaI2PwEQet7K8xMGnfghOmH7l/Gk5zlyTPqEHlkTrirn73EjoWACcWMAEALuphKytXn0V7UOLtH6O98eQrj3/OBCP9wFxBxsDQSssQ871iEvkEp6380hEghDnDr23hBiyWbeFgJPE7v9L1PO1qo4Gn1qaxprzTdQw4UYXq9+iOFc/5tMx+caI7oB+mGLgQHGU+E40BvzzsAFDt/fAN8VIoxVPqR6UzH+G9tYrccEkiRPbIMR/WPPh2XaM5CDZisCAqDfT/ZwB7It4DNOHN+KsDVbUqWhRVIRdgHxhXJWbrycTtp/hKhTkZYatJ8esL9dJq/uwb/savlJw/s+IvXGKa2miseNjhW0rB4DHBjFxPWUiYgopbJmRMGr78A4yy00lT2AVjlKJPyBG23jZtO3kujejOyO2i33+8VcCncS67BIRUCnO5o2mNoZyQhCI8ssO49PBNmoZAGr4nURyL7tl33/+ahlGfaKUxBVoV9Yx3/cXVuLSvlpsbntGiznKeOLm8rf3EX/MDlMG1Q5Aao1z1QV6OKBnLxEV/m1VtA8ndpeEu6zKOUiXMRNsFx+G2baBKOVgQo6bSy6FZ6NbyEpp0UIlY8sllY5C4/3idH47cy6zjSzZJlgAhhAiuIvhvF2QJugPvxKe6pDjSYZVuUBvQt1SsErEGAMafKw3PxE7WTuT1ibV4LsFjlq2idEqk0MRChYsAMzXBXWEH6AmNIQu88hEN5HB65s1ODS/qXerbsEi9ku0I7yryZBgVJVKuROQVCdJ+67OHJYcI8fsxhjlhmEv0sl6TkAOnnIPKqQfAyEiyW19U39m0Ub2AsTBr4W4ZeVHIYrFtIkJrwruzGEG7t20CGhBJryFHvotlTni178xIY8Hjz6b38cwtPEP/3Ble2TCsNWVGuX3Bz8YteXqTtxDZWItxIp+rFz5ySlqxEU5ehHWGggrwBgSPmL/F8TCBrPnr5p++Q/zOkwRpD+M2dB1zfjufthrwdzFdxSvYOFLAxtgjdiA2+OaUHWmJCsFq0dMlb2WcPYm6/9WpHh4BEh92B+3wIUgzhbEAJ1zK5tc+3q36slYTYzon6GsZPUfUSCpKFLzexi/Vf1b5EBfO/8PNEvAqjTzgGk/6zp8jxaHNMbi/w02+4rW/exkhuvnORRGvxLCizLZERJAn82zWwjnYmEiwmh/Y8rh+ovKEpGSPFFy+SMGQh2iwpr2lSHZEM86Et05+jSQti4o/IRFtpaKTsBwytw5+YG9nTysyrWqWMC8hXZZtXSYcxlRS1kep3v5eVwB9f+8wuxEwtDcPux4v1ge10LI81eBYB61pACuSxw94yUrPLl4QOMc/QptcsMNqgV16Xh5kkt1PKQAwh9VhMalWW+dSgPU6iRqPo5p1knxcTaY2sF3ST+lQmXRpN06zdy2MKNMPt9ENXvqBouKO7S2ss5BVPmAbiP8aVzEhCR9j+aoHOwAeQVXsNiSij2zDoBp4gOaxlHDQixErUGly1swsIoX+IaVUfpQPHhVFhznjXF4R7JCOocB/Thktbeg2aupMlrU0ZoHTWz10GdMPuZGVgqa5xY/wh5uwg0bl1/1d+Oo2rdHWvGXld6QXf84qD9BVUXnzWjCX/xPuq57N2zViEDa7HLzlSSEIrgpMCzscTxuyBhsYz/xdvDSAKR8bGw6PL2YDdnbpdXHX7egdMaryWT0xEG3K0hDp6TUn/FBT8SLEcS7JvskPncMRG2LBCmLN6/pJxNGdriWyW6lvSeeO5ruJxpGj4qsv1DF7l0SQN3r6ZS1l8Ge398BFRUt79o8LJ93Bo7y09l3xoWGdZhFaJCvaaK0Cuo12JpqnirPNkVLVFGhcH43VIGRbragOA5KBsEogLN86WczQkd1nqUqCUlFZOI99ZS092zrN4iAxSea2G1jSAt3kNdbG8MwmSSasXZ22moRFUHIyt0IcujutAQY2/KnZs3+8kUTeHYB/muHjwTHtf9auymYNG6Sz36qYEf4Ufb6HBH6FbE60+u9WF2dTjGuKTJ/2foTP2/TAVgelBTjqa+Cxeqf+jXEZKH6oyhXuT/U0xvBC4xRnFKDfUnC//nPzXKHeoNvmSHtWjcPXp+E0DpJonqCtyUOjQZ1EELQ8WfbHBU25+Iy5nX5qCyv3lOIlZVIDbAx6UL/i4lkiDKVZYdpcmIGmEf5jEQpqIGUVgY3hu2ORPqENl7G/C1Hne13aerPgS3nroR2aFnTbkE7PvcX6zcPCtj4SFJfzeSYz0Qx+envLu6oOjCcQCk9i0iFpEgo5EW6dHWNPRkJhcoExJ7hpcbs1yRH8XxD6YJW2/D7JWpSALX9jAZdiGKEp08skerSlVN0EICe9XZhWykUNcVEe3bVALN3ouYZNLAYrMiY/fU+hVAvBg5hVMKO2xRQvDnc3TmnkUD8s07I7ceE9zMjPGG+eQz0znYIjzzqcclVCjFDG2vlcOk5Rts/Mgn62IBDA975JoWOmpIXeEP7CjiI+jsklLdV+ROTjbVZtlXP/H/o8ExpQQSwmqRA92CDkFg2sOxHaxhlf682bVkSGyHe/ee3u8LbKkLU/IdR97PggETEIf1Vw7Mjdlsly97RerL3024LM5MisxqKF8URrcfcXEs6AvV1u2g5pM+MKFpIRhsLXEkn75FDaWofRFHtN7z2Q4o1hxKsYufp10eRIwAAAAASUVORK5CYII=';
const ORIGINAL = { 'fuente/titulos': /^tex ?gyre ?adventor$/i, 'fuente/textos': /^helvetica neue$/i, 'fuente/etiquetas': /^menlo$/i };
const NAMES = { desktop: 'Home · Computadora 1440', mobile: 'Home · Celular 390' };

const V = {}, S = {};

async function loadTokens() {
  for (const v of await figma.variables.getLocalVariablesAsync()) V[v.name] = v;
  for (const s of await figma.getLocalTextStylesAsync()) S[s.name] = s;
  if (!V['papel'] || !S['Títulos/Nombre']) throw new Error('Abre el archivo "Portafolio Daniel Tirado · Base ronda 5" y vuelve a intentarlo.');
  // Cargar las fuentes que usan hoy los estilos de texto.
  const used = new Map();
  for (const s of Object.values(S)) used.set(s.fontName.family + '|' + s.fontName.style, s.fontName);
  await Promise.all([...used.values()].map(f => figma.loadFontAsync(f)));
  await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
}

// Cambia las fuentes provisionales por las de la ronda 5 cuando están instaladas.
async function useOriginalFonts() {
  const all = await figma.listAvailableFontsAsync();
  const missing = [];
  for (const [name, re] of Object.entries(ORIGINAL)) {
    const found = all.filter(f => re.test(f.fontName.family)).map(f => f.fontName);
    const ok = found.some(f => f.style === 'Bold') && (name !== 'fuente/textos' || found.some(f => f.style === 'Regular'));
    if (!ok) { missing.push(name.split('/')[1]); continue; }
    try {
      for (const style of ['Regular', 'Bold']) {
        const f = found.find(x => x.style === style);
        if (f) await figma.loadFontAsync(f);
      }
      const variable = V[name];
      variable.setValueForMode(Object.keys(variable.valuesByMode)[0], found[0].family);
    } catch (e) { missing.push(name.split('/')[1]); }
  }
  return missing;
}

const paint = (name, opacity) => {
  const p = figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: { r: 0, g: 0, b: 0 } }, 'color', V[name]);
  return opacity === undefined ? p : Object.assign({}, p, { opacity });
};

const box = (mode, name, o) => {
  const f = figma.createFrame();
  f.name = name;
  f.layoutMode = mode;
  f.primaryAxisSizingMode = 'AUTO';
  f.counterAxisSizingMode = 'AUTO';
  f.fills = [];
  f.clipsContent = false;
  Object.assign(f, o || {});
  return f;
};
const fill = n => { n.layoutSizingHorizontal = 'FILL'; return n; };
const border = (f, sides) => {
  f.strokes = [paint('linea')];
  f.strokeAlign = 'INSIDE';
  for (const k of ['strokeTopWeight', 'strokeBottomWeight', 'strokeLeftWeight', 'strokeRightWeight']) f[k] = sides.includes(k) ? 1 : 0;
};
const margins = (f, name) => { f.setBoundVariable('paddingLeft', V[name]); f.setBoundVariable('paddingRight', V[name]); };

async function text(parent, style, characters, color, width, name) {
  const t = figma.createText();
  await t.setTextStyleIdAsync(S[style].id);
  t.characters = characters;
  t.fills = [paint(color)];
  if (name) t.name = name;
  parent.appendChild(t);
  if (width) { t.textAutoResize = 'HEIGHT'; t.resize(width, t.height); }
  return t;
}

const pick = (set, wanted) => {
  const main = set.children.find(c => {
    const p = {};
    c.name.split(', ').forEach(x => { const [k, v] = x.split('='); p[k] = v; });
    return Object.keys(wanted).every(k => p[k] === wanted[k]);
  });
  if (!main) throw new Error('Falta una variante de ' + set.name);
  return main.createInstance();
};
const props = (i, values) => {
  const keys = Object.keys(i.componentProperties), out = {};
  for (const name of Object.keys(values)) {
    const key = keys.find(k => k.split('#')[0] === name);
    if (!key) throw new Error('Falta la propiedad ' + name);
    out[key] = values[name];
  }
  i.setProperties(out);
  return i;
};

async function buildHome(C, desktop, grainHash) {
  const D = desktop, W = D ? 1440 : 390, mv = D ? 'margen/computadora' : 'margen/celular', Z = D ? 'Computadora' : 'Celular';
  const tag = D ? 'Etiquetas/12' : 'Etiquetas/11', section = D ? 'Títulos/Sección' : 'Celular/Pregunta y sección';
  const root = box('VERTICAL', D ? NAMES.desktop : NAMES.mobile);
  try {
    root.resize(W, 100);
    root.counterAxisSizingMode = 'FIXED';
    root.primaryAxisSizingMode = 'AUTO';
    root.fills = [paint('papel')];
    root.clipsContent = true;
    root.x = D ? 0 : 1600;
    root.y = 0;

    // Encabezado
    const nav = box('HORIZONTAL', 'Menú', { itemSpacing: D ? 43 : 14 });
    for (const n of ['Work', 'About', 'Contact']) nav.appendChild(props(pick(C.menu, { 'Tamaño': Z, Estado: 'Normal' }), { Texto: n }));
    const head = box(D ? 'HORIZONTAL' : 'VERTICAL', 'Encabezado');
    root.appendChild(head); fill(head); margins(head, mv); border(head, ['strokeBottomWeight']);
    const mono = C.mono.createInstance();
    if (D) {
      Object.assign(head, { paddingTop: 26, paddingBottom: 27, counterAxisAlignItems: 'CENTER', itemSpacing: 24 });
      head.appendChild(mono);
      fill(await text(head, tag, 'UX/UI designer\nGuadalajara, Mexico', 'tinta', 200, 'Rol'));
      head.appendChild(nav);
    } else {
      mono.rescale(32 / 43);
      Object.assign(head, { paddingTop: 16, paddingBottom: 17, itemSpacing: 12 });
      const r = box('HORIZONTAL', 'Fila', { primaryAxisAlignItems: 'SPACE_BETWEEN', counterAxisAlignItems: 'CENTER' });
      head.appendChild(r); fill(r); r.appendChild(mono); r.appendChild(nav);
      await text(head, tag, 'UX/UI designer Guadalajara, Mexico', 'tinta', null, 'Rol');
    }

    // Primera pantalla
    const hero = box('VERTICAL', 'Primera pantalla', { paddingBottom: D ? 0 : 24 });
    root.appendChild(hero); fill(hero); margins(hero, mv);
    const mast = box(D ? 'HORIZONTAL' : 'VERTICAL', 'Nombre y presentación', D
      ? { primaryAxisAlignItems: 'SPACE_BETWEEN', counterAxisAlignItems: 'MAX', paddingTop: 43, paddingBottom: 44 }
      : { paddingTop: 12, paddingBottom: 13, itemSpacing: 18 });
    hero.appendChild(mast); fill(mast); border(mast, ['strokeBottomWeight']);
    const name = await text(mast, D ? 'Títulos/Nombre' : 'Celular/Nombre', 'Daniel Tirado.', 'tinta', null, 'Nombre');
    name.setRangeFills(13, 14, [paint('oxido')]);
    const intro = box('VERTICAL', 'Presentación', { paddingBottom: D ? 6 : 0 });
    mast.appendChild(intro);
    await text(intro, 'Textos/Párrafo', 'I design interfaces by breaking complex tasks into smaller decisions.', 'tinta', D ? 317 : 350);

    const tabs = box('HORIZONTAL', 'Índice del recorrido');
    ['Album', 'Details', 'Review'].forEach((n, i) => tabs.appendChild(props(pick(C.tab, { 'Tamaño': Z, Activa: i ? 'No' : 'Sí' }), { 'Número': '0' + (i + 1), Texto: n })));
    border(tabs, ['strokeTopWeight', 'strokeBottomWeight']);

    const figure = figma.createFrame();
    figure.name = 'Prototipo y disco'; figure.fills = []; figure.clipsContent = true;
    figure.resize(D ? 648 : 350, D ? 580 : 530);
    const disc = C.record.createInstance();
    if (!D) disc.rescale(339.3 / 490);
    figure.appendChild(disc); disc.x = D ? 91 : 46; disc.y = D ? 45 : 95;
    const card = pick(C.card, { 'Tamaño': Z, Estado: 'Album' });
    figure.appendChild(card); card.x = D ? 43 : 27; card.y = D ? 43 : 29;
    const caption = await text(figure, 'Etiquetas/11', 'RYM / Illustrative prototype', 'tinta', null, 'Pie de imagen');
    caption.x = D ? 8 : 20; caption.y = D ? 548 : 498;

    const link = (bg, o) => props(pick(C.link, { Fondo: bg }), o);
    const question = 'How fast can you start a review?';
    const aside = 'The album page gives listeners two choices. Explore the record or start writing right away.';
    const label = '01 / RYM  ·  Mobile concept';
    if (D) {
      const body = box('HORIZONTAL', 'Proyecto RYM');
      hero.appendChild(body); fill(body);
      const left = box('VERTICAL', 'Pregunta y recorrido', { paddingTop: 67, itemSpacing: 39 });
      body.appendChild(left);
      const g = box('VERTICAL', 'Contenido', { itemSpacing: 23 });
      left.appendChild(g);
      await text(g, tag, label, 'oxido');
      await text(g, 'Títulos/Pregunta', question, 'tinta', 570, 'Pregunta');
      g.appendChild(tabs);
      const a = await text(g, 'Textos/Párrafo', aside, 'tinta', 454, 'Explicación');
      a.textAutoResize = 'NONE'; a.resize(454, 76);
      left.appendChild(link('Claro', { Texto: 'Case notes', Flecha: '↓' }));
      body.appendChild(figure);
      fill(left);
    } else {
      const g = box('VERTICAL', 'Proyecto RYM', { paddingTop: 25, itemSpacing: 14 });
      hero.appendChild(g); fill(g);
      await text(g, tag, label, 'oxido');
      const q = box('VERTICAL', 'Pregunta y recorrido', { itemSpacing: 20 });
      g.appendChild(q); fill(q);
      await text(q, 'Celular/Pregunta y sección', question, 'tinta', 340, 'Pregunta');
      q.appendChild(tabs); fill(tabs); tabs.children.forEach(fill);
      const a = await text(g, 'Textos/Menú', aside, 'tinta', 350, 'Explicación');
      a.textAutoResize = 'NONE'; a.resize(350, 67);
      const f = box('VERTICAL', 'Imagen y enlace', { itemSpacing: 8 });
      g.appendChild(f); fill(f); f.appendChild(figure);
      f.appendChild(link('Claro', { Texto: 'Case notes', Flecha: '↓' }));
    }

    // Decisión de diseño
    const study = box(D ? 'HORIZONTAL' : 'VERTICAL', 'Decisión de diseño', { itemSpacing: D ? 72 : 25, paddingTop: D ? 73 : 37, paddingBottom: D ? 72 : 36 });
    root.appendChild(study); fill(study); margins(study, mv); study.fills = [paint('carbon')];
    const s1 = box('VERTICAL', 'Título', { itemSpacing: 18 });
    study.appendChild(s1);
    if (D) { s1.resize(569, 100); s1.counterAxisSizingMode = 'FIXED'; s1.primaryAxisSizingMode = 'AUTO'; } else fill(s1);
    await text(s1, tag, 'RYM / Self-initiated concept', 'naranja');
    await text(s1, section, 'One tap to start.', 'crema');
    const s2 = box('VERTICAL', 'Texto', { itemSpacing: 18 });
    study.appendChild(s2); fill(s2);
    await text(s2, D ? 'Textos/Destacado' : 'Celular/Destacado', 'The shortcut opens the editor directly from the album page.', 'crema', D ? 655 : 350);
    await text(s2, 'Textos/Párrafo', 'Listeners can still explore the record before writing. I kept those details behind a separate control so they don’t interrupt someone ready to write.', 'crema', D ? 545 : 350);
    await text(s2, 'Textos/Párrafo', 'Try a draft and return to the album. Your text stays in the editor until you reload.', 'crema', D ? 545 : 350);
    s2.appendChild(link('Oscuro', { Texto: 'Try the prototype ↑', 'Con flecha': false }));

    // Cómo trabajo
    const about = box('VERTICAL', 'Cómo trabajo', { itemSpacing: D ? 22 : 20, paddingTop: D ? 73 : 37, paddingBottom: D ? 72 : 36 });
    root.appendChild(about); fill(about); margins(about, mv);
    await text(about, tag, '02 / How I work', 'oxido');
    const cols = box(D ? 'HORIZONTAL' : 'VERTICAL', 'Contenido', { itemSpacing: D ? 72 : 20 });
    about.appendChild(cols); fill(cols);
    await text(cols, section, 'I map decisions and interface states.', 'tinta', D ? 569 : 350);
    const rows = box('VERTICAL', 'Método');
    cols.appendChild(rows); fill(rows);
    ['Define the task', 'Keep the context', 'Test the trade-off'].forEach((n, i) => {
      const r = props(pick(C.row, { 'Tamaño': Z, Abierta: 'No' }), { 'Número': '0' + (i + 1), 'Título': n });
      rows.appendChild(r); fill(r);
    });

    // Contacto
    const foot = box(D ? 'HORIZONTAL' : 'VERTICAL', 'Contacto', D
      ? { primaryAxisAlignItems: 'SPACE_BETWEEN', counterAxisAlignItems: 'CENTER', paddingTop: 73, paddingBottom: 72 }
      : { itemSpacing: 18, paddingTop: 31, paddingBottom: 30 });
    root.appendChild(foot); fill(foot); margins(foot, mv);
    foot.fills = [paint('papel-oscuro')]; border(foot, ['strokeTopWeight']);
    await text(foot, D ? 'Títulos/Contacto' : 'Celular/Contacto', 'Contact', 'tinta');
    const links = box('HORIZONTAL', 'Enlaces', { itemSpacing: D ? 24 : 14 });
    foot.appendChild(links);
    for (const n of ['Email [pending]', 'LinkedIn [pending]', 'CV [pending]']) await text(links, D ? 'Textos/Pie' : 'Textos/Chico', n, 'tinta');
    const top = await text(foot, 'Textos/Pie', 'Top ↑', 'tinta');
    top.textDecoration = 'UNDERLINE';

    // Retícula detrás y grano encima, bloqueados para que no estorben al editar.
    const guides = figma.createFrame();
    guides.name = 'Retícula de fondo'; guides.fills = [];
    root.insertChild(0, guides);
    guides.layoutPositioning = 'ABSOLUTE';
    guides.resize(W, root.height); guides.x = 0; guides.y = 0;
    for (const f of [0.05, 0.5, 0.95]) {
      const l = figma.createRectangle();
      l.name = 'Línea'; l.resize(1, root.height); l.fills = [paint('tinta', 0.1)];
      guides.appendChild(l); l.x = Math.round(W * f); l.y = 0;
      l.constraints = { horizontal: 'MIN', vertical: 'STRETCH' };
    }
    guides.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    guides.locked = true;
    const grain = figma.createRectangle();
    grain.name = 'Grano de papel';
    root.appendChild(grain);
    grain.layoutPositioning = 'ABSOLUTE';
    grain.resize(W, root.height); grain.x = 0; grain.y = 0;
    grain.constraints = { horizontal: 'STRETCH', vertical: 'STRETCH' };
    grain.fills = [{ type: 'IMAGE', scaleMode: 'TILE', imageHash: grainHash, scalingFactor: 1 }];
    grain.blendMode = 'MULTIPLY'; grain.opacity = 0.105; grain.locked = true;
    return root;
  } catch (e) { root.remove(); throw e; }
}

async function fixArrow(button) {
  // La flecha del botón se veía como emoji: usar Inter solo en ese carácter.
  const t = button.findOne(n => n.type === 'TEXT' && n.characters === '↗');
  if (t) t.fontName = { family: 'Inter', style: 'Bold' };
}

async function main() {
  await loadTokens();
  const fontNote = m => m.length ? ' Fuentes que siguen provisionales: ' + m.join(', ') + '.' : ' Ya usa las fuentes de la ronda 5.';
  if (figma.command === 'fuentes') return 'Listo.' + fontNote(await useOriginalFonts());

  const home = figma.root.children.find(p => p.name === 'Home') || figma.currentPage;
  const lib = figma.root.children.find(p => p.name === 'Componentes');
  if (!lib) throw new Error('No encuentro la página Componentes en este archivo.');
  await lib.loadAsync();
  await figma.setCurrentPageAsync(home);
  if (home.children.some(n => n.name === NAMES.desktop || n.name === NAMES.mobile)) return 'La home ya está armada en esta página. No cambié nada.';

  const byName = n => { const c = lib.children.find(x => x.name === n); if (!c) throw new Error('Falta el componente ' + n); return c; };
  const C = { mono: byName('Monograma DT'), record: byName('Vinilo'), link: byName('Enlace'), menu: byName('Enlace de menú'), tab: byName('Pestaña'), row: byName('Fila de método'), card: byName('Prototipo RYM') };
  try { await fixArrow(byName('Botón')); } catch (e) { /* detalle menor: la home se arma igual */ }
  const missing = await useOriginalFonts();
  const hash = figma.createImage(figma.base64Decode(GRAIN)).hash;
  const desktop = await buildHome(C, true, hash);
  let mobile;
  try { mobile = await buildHome(C, false, hash); } catch (e) { desktop.remove(); throw e; }
  figma.viewport.scrollAndZoomIntoView([desktop, mobile]);
  return 'Home lista en computadora y celular.' + fontNote(missing);
}

main().then(m => figma.closePlugin(m), e => figma.closePlugin('No se pudo terminar: ' + (e && e.message ? e.message : e)));
